# Projeto Final - Pokédex (entrega parcial)
App em React com React Router, Tailwind CSS, Context API e PokeAPI.

## Como rodar
```bash
npm install
npm run dev
```

## Escopo do projeto
- Objetivo: uma Pokédex que consome a PokeAPI.
- Entregue nesta etapa: estrutura de pastas, Layout com Header/Footer/Outlet, 3 páginas (Home, Pokédex, Sobre), serviço de API, componentes Button e Card e tema claro/escuro.
- Próximas etapas: busca por nome, página de detalhes do Pokémon (rota dinâmica) e favoritos.



## Reflexão

### Qual a importância de separar pages, components e services em um projeto que está crescendo?
Separar deixa cada pasta com uma função. As pages são as telas de cada rota, os components são peças reutilizáveis (como Button e Card) que uso em várias telas, e os services guardam a lógica da API. Assim, se a URL da API mudar, mexo só no api.js e não em todas as telas. Também evito repetir código, acho mais rápido o arquivo que preciso editar e fica mais fácil de testar e de trabalhar em equipe. Se tudo ficasse misturado, o projeto viraria uma bagunça difícil de dar manutenção conforme crescesse.