function Card({ children, className = "" }) {
  return (
    <article
      className={`bg-white border border-slate-200 rounded-2xl shadow-sm p-4 dark:bg-slate-800 dark:border-slate-700 ${className}`}
    >
      {children}
    </article>
  );
}

export default Card;