import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Home() {
  const navigate = useNavigate();

  return (
    <section className="text-center py-10">
      <h1 className="text-3xl sm:text-4xl font-bold mb-3">Bem-vindo à Pokédex</h1>
      <p className="text-slate-600 dark:text-slate-300 mb-6">
        Explore Pokémon consumindo dados da PokeAPI.
      </p>
      <Button onClick={() => navigate("/pokedex")}>Ver Pokédex</Button>
    </section>
  );
}

export default Home;