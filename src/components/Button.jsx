const estilos = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-700",
  secondary:
    "bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600",
};

function Button({ children, variante = "primary", className = "", ...resto }) {
  return (
    <button
      className={`px-4 py-2 rounded-md font-medium transition-colors ${estilos[variante]} ${className}`}
      {...resto}
    >
      {children}
    </button>
  );
}

export default Button;