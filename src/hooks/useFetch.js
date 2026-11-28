import { useState, useEffect } from "react";

export function useFetch(buscar, deps = []) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let cancelado = false; // evita atualizar estado se o componente já saiu

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const resultado = await buscar();
        if (!cancelado) setDados(resultado);
      } catch (e) {
        const mensagem =
          e instanceof TypeError
            ? "Falha na conexão. Verifique sua internet."
            : e.message;
        if (!cancelado) setErro(mensagem);
      } finally {
        if (!cancelado) setCarregando(false);
      }
    }

    carregar();
    return () => {
      cancelado = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { dados, carregando, erro };
}