# Podcasts Brasileiros — Atividades 1, 2, 3 e 4

Projeto acadêmico da disciplina **Linguagem de Script para Web — 2026**, IFTM — Campus Uberaba Parque Tecnológico.

## Publicação
- Site: https://pedroyandeviftm.github.io/Podcasts-Brasileiros/
- Repositório: https://github.com/pedroyandeviftm/Podcasts-Brasileiros

## Páginas
- `index.html`: apresentação semântica do tema e destaques.
- `catalogo.html`: catálogo dinâmico com busca, filtro por select e botões, ordenação, resumo, favoritos e detalhes em `<dialog>`.
- `flow.html`: página editorial dedicada ao Flow Podcast.
- `contato.html`: formulário de indicação com validação por atributos.

## Atividade 3 — dados JSON
O arquivo `dados/podcasts.json` contém 12 registros. Cada podcast possui:
- `id` (number): identificador numérico;
- `nome` (string): nome do programa;
- `categoria` (string): categoria usada nos filtros;
- `ano` (number): ano de início indicado para o programa;
- `ativo` (boolean): indicador de atividade no catálogo;
- `tags` (array de strings): assuntos relacionados;
- `local` (object): objeto aninhado com `cidade` e `estado`;
- `imagem` (string): caminho da imagem;
- `alt` (string): texto alternativo;
- `descricao` e `detalhes` (strings): textos de apresentação.

O catálogo usa `fetch` + `async/await`, verifica `resposta.ok`, trata erros, cria elementos a partir de `<template>` e preenche dados com `textContent`. Busca, filtro, ordenação e resumo com `reduce` reagem aos filtros. Favoritos são serializados com `JSON.stringify` e recuperados com `JSON.parse` no `localStorage`.

## Atividade 2 — SEO
Metadados próprios por página, canonical, Open Graph, imagem social 1200 × 630, favicon SVG, JSON-LD, `robots.txt`, `sitemap.xml`, imagens com `alt` e dimensões. Consulte `SEO.md` para palavras-chave, decisões e tabela de medições Lighthouse.

## Atividade 4 — integração e atributos
- Menu responsivo com `aria-expanded`, `aria-controls` e `hidden`.
- Página atual indicada por `aria-current="page"`.
- Tema claro/escuro com variáveis CSS, `data-tema` e persistência no `localStorage`.
- Cards com atributos `data-*`; filtros usam `dataset` e `classList`.
- `<dialog>` atualiza imagem com `setAttribute` para `src` e `alt`.
- Formulário com `required`, `pattern`, `min`, `minlength`, `aria-invalid` e mensagens `aria-live`.
- HTML, CSS e JavaScript separados, sem `onclick` ou estilos inline.
- Funcionalidade extra: favoritos persistentes no catálogo.

## Executar localmente
O `fetch()` não funciona abrindo HTML diretamente por `file://`. Use a extensão Live Server do VS Code ou outro servidor HTTP local. No GitHub Pages, o site é servido por HTTP/HTTPS.

## Checklist antes da entrega
1. Confirmar que o GitHub Pages está publicado e que o endereço abre sem 404.
2. Testar menu, tema, busca, select, botões de categoria, ordenação, favoritos, diálogo e formulário em celular e desktop.
3. Validar `dados/podcasts.json` em um validador JSON.
4. Validar os dados estruturados em https://validator.schema.org/ e guardar captura de tela.
5. Executar Lighthouse em modo Mobile nas páginas publicadas. Registrar os resultados reais em `SEO.md` e guardar os relatórios/capturas.
6. Adicionar capturas de tela próprias do site ao README, conforme solicitado pelo professor.

**Não foram atribuídas notas Lighthouse fictícias.** As pontuações dependem da execução no navegador e do ambiente de publicação.
