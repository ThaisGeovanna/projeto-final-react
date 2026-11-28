const BASE_URL = "https://pokeapi.co/api/v2";

// Função base de fetch: todas as chamadas passam por aqui
async function get(caminho) {
  const resposta = await fetch(`${BASE_URL}${caminho}`);

  // fetch não dá erro sozinho em 404/500, então checamos na mão
  if (!resposta.ok) {
    throw new Error(`Erro HTTP ${resposta.status}`);
  }
  return resposta.json();
}

export async function listarPokemons(limite = 12) {
  const dados = await get(`/pokemon?limit=${limite}`);

  return dados.results.map((p) => {
    // a URL termina com o id: .../pokemon/25/
    const id = Number(p.url.split("/").filter(Boolean).pop());
    return {
      id,
      nome: p.name,
      imagem: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });
}

export async function buscarPokemon(nome) {
  return get(`/pokemon/${encodeURIComponent(nome)}`);
}