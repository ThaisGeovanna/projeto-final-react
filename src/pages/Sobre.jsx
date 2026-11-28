import Card from "../components/Card";

function Sobre() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Sobre o projeto</h1>
      <Card>
        <p className="mb-2">
          Este é o projeto final da disciplina de React. Ele usa React Router,
          Tailwind CSS, Context API e a PokeAPI.
        </p>
        <p className="text-slate-600 dark:text-slate-300">
          O tema claro/escuro é guardado no localStorage, então a escolha
          continua mesmo depois de recarregar a página.
        </p>
      </Card>
    </section>
  );
}

export default Sobre;