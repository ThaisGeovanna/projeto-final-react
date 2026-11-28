import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext(null);

// Lê o tema salvo no localStorage; se não tiver, usa a preferência do sistema
function temaInicial() {
  try {
    const salvo = localStorage.getItem("tema");
    if (salvo === "dark" || salvo === "light") return salvo;
  } catch {
    // localStorage indisponível: segue para o padrão
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial);

  // sempre que o tema muda: aplica a classe "dark" no <html> e salva
  useEffect(() => {
    document.documentElement.classList.toggle("dark", tema === "dark");
    try {
      localStorage.setItem("tema", tema);
    } catch {
      // ignora se não puder salvar
    }
  }, [tema]);

  function alternarTema() {
    setTema((atual) => (atual === "dark" ? "light" : "dark"));
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  );
}