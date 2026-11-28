import { useContext } from "react";
import { ThemeContext } from "../contexts/themeCtx";

export function useTheme() {
  const contexto = useContext(ThemeContext);
  if (!contexto) {
    throw new Error("useTheme deve ser usado dentro do ThemeProvider");
  }
  return contexto;
}