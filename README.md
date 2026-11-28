# Pokédex - Projeto Final

Aplicação web em React que lista Pokémon consumindo a PokeAPI, com navegação entre páginas, tema claro/escuro e layout responsivo.

- **Deploy:** https://projeto-final-react-5exti8dqf-thais-c5b7.vercel.app
- **Repositório:** https://github.com/ThaisGeovanna/projeto-final-react

## Prints de tela

### Desktop
![Desktop - tema claro](docs/desktop-claro.png)
![Desktop - tema escuro](docs/desktop-escuro.png)

### Mobile
![Mobile](docs/mobile.png)

## Funcionalidades
- Navegação entre páginas sem recarregar (Home, Pokédex e Sobre)
- Lista de Pokémon vinda da PokeAPI, com estados de carregando e erro
- Tema claro/escuro salvo no localStorage
- Página para rotas inexistentes
- Layout responsivo para celular e desktop

## Tecnologias utilizadas
- React
- Vite
- React Router DOM
- Tailwind CSS
- Context API
- PokeAPI
- Vercel (deploy)

## Como rodar localmente
```bash
git clone https://github.com/ThaisGeovanna/projeto-final-react.git
cd projeto-final-react
npm install
npm run dev
```

Para gerar e testar a versão de produção:
```bash
npm run build
npm run preview
```

## Deploy
O projeto está publicado na Vercel. Como é uma SPA, o arquivo vercel.json redireciona todas as rotas para o index.html, para que links diretos (como /pokedex) não deem erro 404.

## Reflexão

### Qual o impacto de ter um projeto documentado e publicado no portfólio? Por que o README é a primeira coisa que um recrutador lê?
Ter um projeto publicado e documentado mostra que sei concluir o ciclo inteiro: desenvolver, corrigir erros de build, publicar e explicar o que fiz. Em vez de só dizer que sei React, eu mostro o app funcionando em um link e o código organizado no GitHub, o que prova minha habilidade na prática. O README é a primeira coisa que o recrutador lê porque é a página inicial do repositório e ele tem pouco tempo. Em poucos segundos ele entende o que o projeto faz, vê as tecnologias e os prints e abre o deploy sem precisar baixar nada. Um README claro também mostra organização e boa comunicação, e um projeto sem ele costuma ser ignorado, mesmo que o código seja bom.

## Autoria
Feito por [ThaisGeovanna](https://github.com/ThaisGeovanna).