import { NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";
import Button from "./Button";

const base = "px-3 py-2 rounded-md text-sm sm:text-base font-medium transition-colors";

function classeLink({ isActive }) {
  return isActive
    ? `${base} bg-indigo-600 text-white`
    : `${base} text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700`;
}

function Header() {
  const { tema, alternarTema } = useTheme();

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-slate-200 dark:bg-slate-800 dark:border-slate-700">
      <nav className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
          Projeto Final
        </span>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <NavLink to="/" end className={classeLink}>Home</NavLink>
          <NavLink to="/pokedex" className={classeLink}>Pokédex</NavLink>
          <NavLink to="/sobre" className={classeLink}>Sobre</NavLink>

          <Button variante="secondary" onClick={alternarTema}>
            {tema === "dark" ? "☀️ Claro" : "🌙 Escuro"}
          </Button>
        </div>
      </nav>
    </header>
  );
}

export default Header;