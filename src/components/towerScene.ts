import * as THREE from "three";

/**
 * Cena 3D da etapa "Projeto": duas torres abstratas em linhas douradas sobre um embasamento,
 * com a planta desenhada no chão. As peças aparecem andar por andar conforme setBuild().
 * É uma representação estilizada, não um modelo de nenhum empreendimento.
 */
export type TowerScene = {
  /** Quantidade total de "andares" (embasamento + torres + coberturas). */
  total: number;
  setBuild(b: number): void;
  setSpin(rad: number): void;
  resize(): void;
  play(): void;
  pause(): void;
  dispose(): void;
};

const GOLD = new THREE.Color("#c5a77a");
const FLOOR_H = 0.42;
const TOWER_FLOORS = 16;
const PODIUM_FLOORS = 2;
const PODIUM_H = 0.55;
const TOWERS = [
  { x: -2.05, w: 2.5, d: 2.1 },
  { x: 2.05, w: 2.5, d: 2.1 },
];
const PODIUM = { w: 7.4, d: 3.2 };

type Piece = { obj: THREE.LineSegments; mat: THREE.LineBasicMaterial };

/** Contorno de uma laje (retângulo) mais os montantes verticais das fachadas até a laje de cima. */
function floorSegments(cx: number, y: number, w: number, d: number, h: number, step: number, out: number[]) {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const z0 = -d / 2;
  const z1 = d / 2;
  // laje
  out.push(x0, y, z0, x1, y, z0, x1, y, z0, x1, y, z1, x1, y, z1, x0, y, z1, x0, y, z1, x0, y, z0);
  if (h <= 0) return;
  // montantes nas fachadas da frente e de trás
  const nx = Math.max(2, Math.round(w / step));
  for (let i = 0; i <= nx; i++) {
    const x = x0 + (w * i) / nx;
    out.push(x, y, z0, x, y + h, z0, x, y, z1, x, y + h, z1);
  }
  // montantes nas laterais
  const nz = Math.max(1, Math.round(d / step));
  for (let i = 1; i < nz; i++) {
    const z = z0 + (d * i) / nz;
    out.push(x0, y, z, x0, y + h, z, x1, y, z, x1, y + h, z);
  }
}

export function createTowerScene(canvas: HTMLCanvasElement, opts: { mobile: boolean }): TowerScene | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.mobile ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(opts.mobile ? 40 : 30, 1, 0.1, 200);
  const group = new THREE.Group();
  scene.add(group);

  const disposables: { dispose(): void }[] = [];
  const makeLines = (positions: number[], opacity: number) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity, depthWrite: false });
    disposables.push(geo, mat);
    const obj = new THREE.LineSegments(geo, mat);
    group.add(obj);
    return { obj, mat };
  };

  // Planta no chão: malha fina e o contorno das projeções dos prédios
  const grid: number[] = [];
  const gw = 12;
  const gd = 7;
  for (let x = -gw / 2; x <= gw / 2 + 1e-6; x += 0.8) grid.push(x, 0, -gd / 2, x, 0, gd / 2);
  for (let z = -gd / 2; z <= gd / 2 + 1e-6; z += 0.8) grid.push(-gw / 2, 0, z, gw / 2, 0, z);
  makeLines(grid, 0.16);
  const plan: number[] = [];
  floorSegments(0, 0.001, PODIUM.w, PODIUM.d, 0, 1, plan);
  TOWERS.forEach((t) => floorSegments(t.x, 0.001, t.w, t.d, 0, 1, plan));
  makeLines(plan, 0.55);

  // Peças que se constroem: embasamento, andares das torres e coberturas
  const pieces: Piece[] = [];
  const base: number[] = []; // altura de cada peça, para o efeito de "assentar"
  for (let i = 0; i < PODIUM_FLOORS; i++) {
    const seg: number[] = [];
    floorSegments(0, i * PODIUM_H, PODIUM.w, PODIUM.d, PODIUM_H, 0.62, seg);
    pieces.push(makeLines(seg, 0));
    base.push(i * PODIUM_H);
  }
  const towerBase = PODIUM_FLOORS * PODIUM_H;
  for (let i = 0; i < TOWER_FLOORS; i++) {
    const seg: number[] = [];
    const y = towerBase + i * FLOOR_H;
    TOWERS.forEach((t) => floorSegments(t.x, y, t.w, t.d, FLOOR_H, opts.mobile ? 0.62 : 0.42, seg));
    pieces.push(makeLines(seg, 0));
    base.push(y);
  }
  const roof: number[] = [];
  const top = towerBase + TOWER_FLOORS * FLOOR_H;
  TOWERS.forEach((t) => floorSegments(t.x, top, t.w, t.d, 0, 1, roof));
  pieces.push(makeLines(roof, 0));
  base.push(top);
  pieces.forEach((p) => (p.obj.visible = false));

  const height = top;
  let spin = 0;
  let t0 = performance.now();
  let raf = 0;
  let playing = false;

  const render = () => {
    const t = (performance.now() - t0) / 1000;
    group.rotation.y = -0.55 + spin + t * 0.05;
    renderer.render(scene, camera);
  };
  const loop = () => {
    render();
    raf = requestAnimationFrame(loop);
  };

  const api: TowerScene = {
    total: pieces.length,
    setBuild(b) {
      pieces.forEach((p, i) => {
        const o = Math.min(1, Math.max(0, b - i));
        p.obj.visible = o > 0.001;
        p.mat.opacity = o;
        p.obj.position.y = (1 - o) * 0.35;
      });
      if (!playing) render();
    },
    setSpin(rad) {
      spin = rad;
      if (!playing) render();
    },
    resize() {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Enquadra o conjunto inteiro pela altura e pela largura da tela.
      const vfov = (camera.fov * Math.PI) / 180;
      const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
      const fillH = opts.mobile ? 0.48 : 0.7;
      const fillW = opts.mobile ? 0.8 : 0.42;
      const span = 8.6; // largura do conjunto visto de lado, girando
      const dist = Math.max(height / 2 / Math.tan(vfov / 2) / fillH, span / 2 / Math.tan(hfov / 2) / fillW);
      camera.position.set(0, height * 0.5 + dist * 0.24, dist);
      camera.lookAt(0, height * 0.5, 0);
      // Posição na tela: à direita do painel no desktop, acima do painel no celular.
      const cx = opts.mobile ? 0.5 : 0.64;
      const cy = opts.mobile ? 0.36 : 0.47;
      camera.setViewOffset(w, h, -(cx - 0.5) * w, -(cy - 0.5) * h, w, h);
      camera.updateProjectionMatrix();
      if (!playing) render();
    },
    play() {
      if (playing) return;
      playing = true;
      raf = requestAnimationFrame(loop);
    },
    pause() {
      if (!playing) return;
      playing = false;
      cancelAnimationFrame(raf);
    },
    dispose() {
      api.pause();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
  t0 = performance.now();
  api.resize();
  return api;
}
