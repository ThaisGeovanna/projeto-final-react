import { listarPokemons } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import Card from "../components/Card";

function Pokedex() {
  const { dados, carregando, erro } = useFetch(() => listarPokemons(12), []);

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Pokédex</h1>

      {carregando && <p>Carregando...</p>}
      {erro && <p className="text-red-600 dark:text-red-400">{erro}</p>}

      {dados && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {dados.map((p) => (
            <Card key={p.id} className="text-center">
              <img src={p.imagem} alt={p.nome} className="w-28 h-28 object-contain mx-auto" />
              <h2 className="font-semibold capitalize mt-2">{p.nome}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">#{p.id}</p>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}

export default Pokedex;