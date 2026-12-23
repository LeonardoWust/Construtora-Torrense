import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { TRAJETORIA_PADRAO, isObraTrajetoria, type ObraTrajetoria } from "../data/trajetoria";
import { supabase } from "../lib/supabase";

interface TrajetoriaContextType {
  obras: ObraTrajetoria[];
  isLoading: boolean;
  isLocalMode: boolean;
  salvarObras: (obras: ObraTrajetoria[]) => Promise<void>;
}

const TrajetoriaContext = createContext<TrajetoriaContextType | undefined>(undefined);
const STORAGE_KEY = "construtora_trajetoria";
const CONFIG_KEY = "trajetoria";
const BUCKET = "empreendimentos";

const lerLista = (value: unknown): ObraTrajetoria[] | null =>
  Array.isArray(value) && value.every(isObraTrajetoria) ? value : null;

/** No Supabase, fotos novas (data URL) vão para o bucket antes de salvar a lista. */
async function enviarFotos(obras: ObraTrajetoria[]) {
  const client = supabase;
  if (!client) return { obras, enviados: [] as string[] };
  const enviados: string[] = [];
  try {
    const resultado: ObraTrajetoria[] = [];
    for (const obra of obras) {
      if (!obra.foto || !obra.foto.src.startsWith("data:")) {
        resultado.push(obra);
        continue;
      }
      const resp = await fetch(obra.foto.src);
      const blob = await resp.blob();
      const path = `trajetoria/${crypto.randomUUID()}.jpg`;
      const { error } = await client.storage.from(BUCKET).upload(path, blob, { contentType: blob.type, upsert: false });
      if (error) throw error;
      enviados.push(path);
      resultado.push({ ...obra, foto: { ...obra.foto, src: client.storage.from(BUCKET).getPublicUrl(path).data.publicUrl } });
    }
    return { obras: resultado, enviados };
  } catch (error) {
    if (enviados.length) await client.storage.from(BUCKET).remove(enviados);
    throw error;
  }
}

export const TrajetoriaProvider = ({ children }: { children: ReactNode }) => {
  const [obras, setObras] = useState<ObraTrajetoria[]>(() => {
    if (supabase) return [];
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) return lerLista(JSON.parse(salvo)) ?? TRAJETORIA_PADRAO;
    } catch (e) {
      console.error("Erro ao ler a trajetória salva no navegador:", e);
    }
    return TRAJETORIA_PADRAO;
  });
  const [isLoading, setIsLoading] = useState(Boolean(supabase));

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    void (async () => {
      try {
        const { data, error } = await client.from("site_config").select("valor").eq("chave", CONFIG_KEY).maybeSingle();
        if (error) throw error;
        // Sem registro ainda (nunca salvo pelo painel): usa a lista padrão.
        setObras((data && lerLista(data.valor)) || TRAJETORIA_PADRAO);
      } catch (error) {
        console.warn("Não foi possível carregar a trajetória do Supabase; usando a lista padrão.", error);
        setObras(TRAJETORIA_PADRAO);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const salvarObras = async (novas: ObraTrajetoria[]) => {
    if (!supabase) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(novas));
      setObras(novas);
      return;
    }
    const { obras: prontas, enviados } = await enviarFotos(novas);
    const { error } = await supabase
      .from("site_config")
      .upsert({ chave: CONFIG_KEY, valor: prontas, updated_at: new Date().toISOString() });
    if (error) {
      if (enviados.length) await supabase.storage.from(BUCKET).remove(enviados);
      throw new Error(
        "Não foi possível salvar a trajetória. Confira se o arquivo supabase/setup.sql mais recente foi executado no Supabase.",
      );
    }
    setObras(prontas);
  };

  return (
    <TrajetoriaContext.Provider value={{ obras, isLoading, isLocalMode: !supabase, salvarObras }}>
      {children}
    </TrajetoriaContext.Provider>
  );
};

export const useTrajetoria = () => {
  const context = useContext(TrajetoriaContext);
  if (!context) throw new Error("useTrajetoria must be used within a TrajetoriaProvider");
  return context;
};
