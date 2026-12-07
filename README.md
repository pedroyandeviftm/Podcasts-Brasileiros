# Podcasts Brasileiros

Projeto desenvolvido para a disciplina **Linguagem de Script para Web**, do curso de Análise e Desenvolvimento de Sistemas do Instituto Federal do Triângulo Mineiro (IFTM) — Campus Uberaba Parque Tecnológico.

O site apresenta um catálogo de podcasts brasileiros, permitindo consultar informações, pesquisar, filtrar, ordenar e favoritar podcasts.

---

## Demonstração do projeto

**Site publicado:** https://pedroyandeviftm.github.io/Podcasts-Brasileiros/

---

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- JSON
- Fetch API
- LocalStorage
- Schema.org (JSON-LD)

---

## Funcionalidades

- Página inicial com apresentação do projeto.
- Catálogo dinâmico de podcasts.
- Carregamento dos dados por meio de arquivo JSON.
- Busca de podcasts por texto.
- Filtro por categoria.
- Ordenação dos resultados.
- Resumo estatístico atualizado conforme os filtros.
- Sistema de favoritos com persistência no LocalStorage.
- Página de detalhes de podcast.
- Formulário de contato com validação.
- Layout responsivo.
- Alternância entre tema claro e escuro.

---

## Estrutura dos dados JSON

Os podcasts são armazenados em um arquivo JSON separado da estrutura HTML.

Arquivo: `dados/podcasts.json`

Cada registro possui os seguintes campos:

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | Number | Identificador único do podcast. |
| `nome` | String | Nome do podcast. |
| `categoria` | String | Categoria principal do conteúdo. |
| `ano` | Number | Ano de início do podcast. |
| `ativo` | Boolean | Indica se o podcast continua ativo. |
| `tags` | Array de String | Palavras-chave relacionadas ao podcast. |
| `local` | Object | Objeto com informações de localização. |
| `local.cidade` | String | Cidade de origem ou localização informada. |
| `local.estado` | String | Sigla do estado. |
| `imagem` | String (URL) | Endereço da imagem de divulgação do podcast. |
| `alt` | String | Texto alternativo da imagem para acessibilidade. |
| `descricao` | String | Resumo breve sobre o podcast. |
| `detalhes` | String | Descrição ampliada com informações adicionais sobre o programa. |

---

## Atividade 2 — SEO

Foram implementadas técnicas de otimização para mecanismos de busca:

- Títulos e descrições individuais por página.
- URL canônica.
- Metadados Open Graph.
- Imagem para compartilhamento.
- Favicon.
- Dados estruturados com JSON-LD.
- Arquivos `robots.txt` e `sitemap.xml`.
- Links internos entre as páginas.
- Imagens com textos alternativos.

### Validação do Schema.org

![Validação Schema.org](imagens/print_schema.png)

### Teste Lighthouse — index

| Categoria | Pontuação |
|---|---|
| Performance | 91 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

![Lighthouse index](imagens/print_Lighthouse_index.png)

### Teste Lighthouse — flow

| Categoria | Pontuação |
|---|---|
| Performance | 95 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

![Lighthouse flow](imagens/print_Lighthouse_flow.png)

### Teste Lighthouse — catálogo

| Categoria | Pontuação |
|---|---|
| Performance | 97 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

![Lighthouse catálogo](imagens/print_Lighthouse_catalogo.png)
---

## Atividade 3 — Catálogo dinâmico em JSON

O catálogo utiliza um arquivo JSON próprio para armazenar os dados dos podcasts.

O JavaScript realiza o carregamento utilizando `fetch()` e `async/await`, verificando a resposta HTTP e tratando possíveis erros.

A renderização dos elementos utiliza estruturas HTML criadas a partir de templates e preenchidas com `textContent`, evitando inserir diretamente dados externos com `innerHTML`.

Funcionalidades implementadas:

- Busca textual.
- Filtro de categorias gerado a partir dos dados.
- Ordenação dos resultados.
- Resumo estatístico com `reduce()`.
- Favoritos armazenados com `JSON.stringify()` no `localStorage`.
- Restauração dos favoritos ao abrir a página.
- Mensagem para resultados não encontrados.
- Contador acessível com `aria-live`.

### Validação do arquivo JSON

![Validação JSON](imagens/print_validacao_json.png)

---

## Atividade 4 — Integração e manipulação do DOM

O projeto utiliza JavaScript para integrar as páginas e adicionar interatividade.

Entre os recursos utilizados estão:

- Manipulação de atributos HTML.
- Utilização de `dataset`.
- Manipulação de classes com `classList`.
- Eventos de interação.
- Navegação responsiva.
- Manipulação do DOM.
- Elementos de diálogo com `dialog`.
- Validação de formulários.
- Armazenamento de preferências no navegador.

---

## Como executar o projeto localmente

1. Faça o download ou clone o repositório:

   ```bash
   git clone https://github.com/pedroyandeviftm/Podcasts-Brasileiros.git
   ```

2. Abra a pasta do projeto no Visual Studio Code.

3. Instale a extensão Live Server.

4. Abra o arquivo `index.html` com a opção **Open with Live Server**.

5. Acesse o endereço local disponibilizado pelo Live Server.

**Observação:** é necessário utilizar um servidor local para que o carregamento dos arquivos JSON com `fetch()` funcione corretamente.

---

## Organização do projeto

```text
Podcasts-Brasileiros/
├── dados/
│   └── podcasts.json
├── imagens/
├── scripts/
│   └── app.js
├── styles/
├── index.html
├── catalogo.html
├── flow.html
├── contato.html
├── robots.txt
├── sitemap.xml
├── SEO.md
└── README.md
```

---

## Autor

Projeto acadêmico desenvolvido para a disciplina Linguagem de Script para Web.

**Curso:** Análise e Desenvolvimento de Sistemas  
**Instituição:** Instituto Federal do Triângulo Mineiro — Campus Uberaba Parque Tecnológico  
**Professor:** Dr. Ernani Viriato de Melo