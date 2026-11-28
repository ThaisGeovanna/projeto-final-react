import { Link } from "react-router-dom";

function NaoEncontrada() {
  return (
    <section className="text-center py-10">
      <h1 className="text-3xl font-bold mb-2">Página não encontrada</h1>
      <Link to="/" className="text-indigo-600 underline dark:text-indigo-400">
        Voltar para a Home
      </Link>
    </section>
  );
}

export default NaoEncontrada;