import { useEffect, useState } from "react";
import { useEmpreendimentos } from "../../context/EmpreendimentosContext";
import { useTrajetoria } from "../../context/TrajetoriaContext";
import { TRAJETORIA_PADRAO, type ObraTrajetoria } from "../../data/trajetoria";
import compressImage from "../../lib/compressImage";

const inputStyle = { width: "100%", padding: ".6rem", border: "1px solid #ccc", borderRadius: "4px" };
const labelStyle = { display: "block", marginBottom: ".35rem", fontWeight: "bold", fontSize: ".875rem" };
const cardStyle = { backgroundColor: "#fff", padding: "1.25rem", borderRadius: "8px", marginBottom: "1rem", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" };
const smallBtn = { padding: ".35rem .7rem", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: ".85rem" };

const novaChave = () => `obra-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export default function AdminTrajetoria() {
  const { obras, isLoading, isLocalMode, salvarObras } = useTrajetoria();
  const { empreendimentos } = useEmpreendimentos();
  const [lista, setLista] = useState<ObraTrajetoria[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);
  const [empParaAdicionar, setEmpParaAdicionar] = useState("");

  useEffect(() => {
    if (isLoading || carregado) return;
    setLista(obras);
    setCarregado(true);
  }, [isLoading, obras, carregado]);

  const alterado = carregado && JSON.stringify(lista) !== JSON.stringify(obras);
  const empPorId = new Map(empreendimentos.map((e) => [e.id, e]));
  const naLista = new Set(lista.map((o) => o.empreendimentoId).filter(Boolean));
  const disponiveis = empreendimentos.filter((e) => !naLista.has(e.id));

  const mudar = (i: number, campos: Partial<ObraTrajetoria>) => {
    setMensagem(null);
    setLista((atual) => atual.map((o, idx) => (idx === i ? { ...o, ...campos } : o)));
  };

  const mover = (i: number, d: -1 | 1) => {
    setMensagem(null);
    setLista((atual) => {
      const j = i + d;
      if (j < 0 || j >= atual.length) return atual;
      const copia = [...atual];
      [copia[i], copia[j]] = [copia[j], copia[i]];
      return copia;
    });
  };

  const remover = (i: number) => {
    if (!window.confirm(`Tirar "${lista[i].nome || "esta obra"}" da trajetória da Home?`)) return;
    setMensagem(null);
    setLista((atual) => atual.filter((_, idx) => idx !== i));
  };

  const adicionarEmpreendimento = () => {
    const emp = empPorId.get(empParaAdicionar);
    if (!emp) return;
    const capa = emp.galeria[0];
    setMensagem(null);
    setLista((atual) => [
      ...atual,
      {
        chave: novaChave(),
        empreendimentoId: emp.id,
        nome: emp.nome,
        ano: "",
        tipo: "",
        local: emp.cidade,
        nota: "",
        foto: capa ? { src: capa.src, alt: capa.alt } : null,
      },
    ]);
    setEmpParaAdicionar("");
  };

  const adicionarAvulsa = () => {
    setMensagem(null);
    setLista((atual) => [
      ...atual,
      { chave: novaChave(), empreendimentoId: "", nome: "", ano: "", tipo: "", local: "", nota: "", foto: null },
    ]);
  };

  const trocarVinculo = (i: number, empreendimentoId: string) => {
    const emp = empPorId.get(empreendimentoId);
    const obra = lista[i];
    if (!emp) {
      mudar(i, { empreendimentoId: "" });
      return;
    }
    const capa = emp.galeria[0];
    mudar(i, {
      empreendimentoId,
      nome: obra.nome || emp.nome,
      local: obra.local || emp.cidade,
      foto: obra.foto ?? (capa ? { src: capa.src, alt: capa.alt } : null),
    });
  };

  const enviarFoto = async (i: number, file: File | undefined) => {
    if (!file) return;
    try {
      const src = await compressImage(file, 1000);
      mudar(i, { foto: { src, alt: lista[i].foto?.alt || lista[i].nome } });
    } catch {
      window.alert(`Erro ao processar a imagem "${file.name}". Tente uma imagem menor.`);
    }
  };

  const salvar = async () => {
    const semNome = lista.findIndex((o) => !o.nome.trim());
    if (semNome >= 0) {
      setMensagem({ tipo: "erro", texto: `A obra nº ${semNome + 1} está sem nome.` });
      return;
    }
    setSalvando(true);
    setMensagem(null);
    try {
      const limpa = lista.map((o) => ({
        ...o,
        nome: o.nome.trim(),
        ano: o.ano.trim(),
        tipo: o.tipo.trim(),
        local: o.local.trim(),
        nota: o.nota.trim(),
      }));
      await salvarObras(limpa);
      setLista(limpa);
      setMensagem({ tipo: "ok", texto: "Trajetória salva. A Home já mostra a nova lista." });
    } catch (error) {
      setMensagem({ tipo: "erro", texto: error instanceof Error ? error.message : "Não foi possível salvar." });
    } finally {
      setSalvando(false);
    }
  };

  const restaurarPadrao = () => {
    if (!window.confirm("Voltar para a lista original de obras? As alterações só valem depois de salvar.")) return;
    setMensagem(null);
    setLista(TRAJETORIA_PADRAO);
  };

  if (!carregado) return <p role="status">Carregando trajetória...</p>;

  return (
    <div style={{ maxWidth: "960px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", gap: "1rem", flexWrap: "wrap" }}>
        <h1>Trajetória da Home</h1>
        <div style={{ display: "flex", gap: ".75rem", alignItems: "center" }}>
          {isLocalMode && (
            <span style={{ padding: ".4rem .8rem", backgroundColor: "#fef3c7", color: "#92400e", borderRadius: "4px", fontSize: ".85rem" }}>
              Modo local: só este navegador vê as mudanças
            </span>
          )}
          <button type="button" onClick={salvar} disabled={salvando || !alterado} className="btn btn--gold">
            {salvando ? "Salvando..." : alterado ? "Salvar trajetória" : "Tudo salvo"}
          </button>
        </div>
      </div>
      <p style={{ color: "#4b5563", marginBottom: "1.5rem" }}>
        Esta é a lista "Nossas obras" da Home, na ordem em que aparece. Obras ligadas a um empreendimento viram link para a
        página dele. Campos de ano, tipo e local deixados em branco aparecem como "DADO A CONFIRMAR".
      </p>

      {mensagem && (
        <p role={mensagem.tipo === "erro" ? "alert" : "status"} style={{ ...cardStyle, color: mensagem.tipo === "erro" ? "#b91c1c" : "#166534" }}>
          {mensagem.texto}
        </p>
      )}

      {lista.length === 0 && (
        <p style={{ ...cardStyle, color: "#6b7280" }}>Nenhuma obra na lista. A seção "Nossas obras" fica escondida na Home.</p>
      )}

      {lista.map((o, i) => {
        const emp = o.empreendimentoId ? empPorId.get(o.empreendimentoId) : undefined;
        const vinculoQuebrado = Boolean(o.empreendimentoId) && !emp;
        return (
          <section key={o.chave} style={cardStyle} aria-label={`Obra ${i + 1}: ${o.nome || "sem nome"}`}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", gap: ".5rem" }}>
              <strong>
                {i + 1}. {o.nome || "Nova obra"}
              </strong>
              <div style={{ display: "flex", gap: ".4rem" }}>
                <button type="button" onClick={() => mover(i, -1)} disabled={i === 0} style={{ ...smallBtn, backgroundColor: "#e5e7eb" }} aria-label="Subir na lista">
                  ↑ Subir
                </button>
                <button type="button" onClick={() => mover(i, 1)} disabled={i === lista.length - 1} style={{ ...smallBtn, backgroundColor: "#e5e7eb" }} aria-label="Descer na lista">
                  ↓ Descer
                </button>
                <button type="button" onClick={() => remover(i)} style={{ ...smallBtn, backgroundColor: "#ef4444", color: "#fff" }}>
                  Tirar da lista
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "1.25rem" }}>
              <div>
                {o.foto ? (
                  <img src={o.foto.src} alt={o.foto.alt} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} />
                ) : (
                  <div style={{ width: "100%", aspectRatio: "4 / 3", display: "grid", placeItems: "center", backgroundColor: "#f3f4f6", color: "#6b7280", fontSize: ".75rem", textTransform: "uppercase", letterSpacing: ".1em" }}>
                    Foto pendente
                  </div>
                )}
                {emp && emp.galeria.length > 0 && (
                  <select
                    style={{ ...inputStyle, marginTop: ".5rem", fontSize: ".8rem" }}
                    value=""
                    onChange={(e) => {
                      const foto = emp.galeria[Number(e.target.value)];
                      if (foto) mudar(i, { foto: { src: foto.src, alt: foto.alt } });
                    }}
                    aria-label="Escolher foto da galeria do empreendimento"
                  >
                    <option value="">Usar foto da galeria...</option>
                    {emp.galeria.map((f, idx) => (
                      <option key={f.src} value={idx}>
                        {idx + 1}. {f.alt || "Foto"}
                      </option>
                    ))}
                  </select>
                )}
                <label style={{ display: "block", marginTop: ".5rem", fontSize: ".8rem", color: "#374151" }}>
                  Enviar outra foto
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "block", marginTop: ".25rem", fontSize: ".75rem", maxWidth: "100%" }}
                    onChange={(e) => {
                      void enviarFoto(i, e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>
                {o.foto && (
                  <button type="button" onClick={() => mudar(i, { foto: null })} style={{ ...smallBtn, marginTop: ".5rem", backgroundColor: "#e5e7eb", width: "100%" }}>
                    Remover foto
                  </button>
                )}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem 1rem", alignContent: "start" }}>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={labelStyle} htmlFor={`vinc-${o.chave}`}>Empreendimento ligado (vira link na Home)</label>
                  <select id={`vinc-${o.chave}`} style={inputStyle} value={emp ? o.empreendimentoId : ""} onChange={(e) => trocarVinculo(i, e.target.value)}>
                    <option value="">Nenhum (obra sem página no site)</option>
                    {empreendimentos
                      .filter((e) => e.id === o.empreendimentoId || !naLista.has(e.id))
                      .map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.nome}
                        </option>
                      ))}
                  </select>
                  {vinculoQuebrado && (
                    <p style={{ color: "#b45309", fontSize: ".8rem", marginTop: ".25rem" }}>
                      O empreendimento ligado foi excluído. A obra aparece sem link.
                    </p>
                  )}
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={labelStyle} htmlFor={`nome-${o.chave}`}>Nome</label>
                  <input id={`nome-${o.chave}`} style={inputStyle} value={o.nome} onChange={(e) => mudar(i, { nome: e.target.value })} required />
                </div>
                <div>
                  <label style={labelStyle} htmlFor={`ano-${o.chave}`}>Ano</label>
                  <input id={`ano-${o.chave}`} style={inputStyle} value={o.ano} onChange={(e) => mudar(i, { ano: e.target.value })} placeholder="Ex.: 2020" />
                </div>
                <div>
                  <label style={labelStyle} htmlFor={`tipo-${o.chave}`}>Tipo</label>
                  <input id={`tipo-${o.chave}`} style={inputStyle} value={o.tipo} onChange={(e) => mudar(i, { tipo: e.target.value })} placeholder="Ex.: Edifício residencial" />
                </div>
                <div>
                  <label style={labelStyle} htmlFor={`local-${o.chave}`}>Local</label>
                  <input id={`local-${o.chave}`} style={inputStyle} value={o.local} onChange={(e) => mudar(i, { local: e.target.value })} placeholder="Ex.: Torres, RS" />
                </div>
                <div>
                  <label style={labelStyle} htmlFor={`nota-${o.chave}`}>Frase acima do nome (opcional)</label>
                  <input id={`nota-${o.chave}`} style={inputStyle} value={o.nota} onChange={(e) => mudar(i, { nota: e.target.value })} placeholder="Ex.: Obra mais recente" />
                </div>
                {o.foto && (
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle} htmlFor={`alt-${o.chave}`}>Descrição da foto (para leitores de tela)</label>
                    <input
                      id={`alt-${o.chave}`}
                      style={inputStyle}
                      value={o.foto.alt}
                      onChange={(e) => mudar(i, { foto: { src: o.foto!.src, alt: e.target.value } })}
                    />
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <div style={{ ...cardStyle, display: "flex", gap: ".75rem", flexWrap: "wrap", alignItems: "center" }}>
        <select style={{ ...inputStyle, width: "auto", minWidth: "260px" }} value={empParaAdicionar} onChange={(e) => setEmpParaAdicionar(e.target.value)} aria-label="Empreendimento para adicionar">
          <option value="">{disponiveis.length ? "Escolha um empreendimento..." : "Todos os empreendimentos já estão na lista"}</option>
          {disponiveis.map((e) => (
            <option key={e.id} value={e.id}>
              {e.nome}
            </option>
          ))}
        </select>
        <button type="button" onClick={adicionarEmpreendimento} disabled={!empParaAdicionar} className="btn btn--gold">
          + Adicionar empreendimento
        </button>
        <button type="button" onClick={adicionarAvulsa} style={{ ...smallBtn, padding: ".6rem 1rem", backgroundColor: "#e5e7eb" }}>
          + Adicionar obra sem página
        </button>
        <button type="button" onClick={restaurarPadrao} style={{ ...smallBtn, padding: ".6rem 1rem", backgroundColor: "transparent", color: "#4b5563", marginLeft: "auto" }}>
          Restaurar lista original
        </button>
      </div>
    </div>
  );
}
