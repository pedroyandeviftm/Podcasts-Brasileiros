const raiz = document.documentElement;
const btnMenu = document.querySelector("#btn-menu");
const menu = document.querySelector("#menu");
const btnTema = document.querySelector("#btn-tema");

if (btnMenu && menu) {
  const desktop = window.matchMedia("(min-width: 761px)");

  function atualizarMenu() {
    if (desktop.matches) {
      menu.hidden = false;
      btnMenu.setAttribute("aria-expanded", "false");
    } else {
      menu.hidden = true;
      btnMenu.setAttribute("aria-expanded", "false");
    }
  }

  atualizarMenu();

  desktop.addEventListener("change", atualizarMenu);

  btnMenu.addEventListener("click", () => {
    const aberto = !menu.hidden;

    menu.hidden = aberto;
    btnMenu.setAttribute("aria-expanded", String(!aberto));
  });
}

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  btnTema?.setAttribute("aria-pressed", String(tema === "escuro"));
  if (btnTema) btnTema.textContent = tema === "escuro" ? "Tema claro" : "Tema escuro";
  localStorage.setItem("tema", tema);
}
aplicarTema(localStorage.getItem("tema") ?? "claro");
btnTema?.addEventListener("click", () => aplicarTema(raiz.dataset.tema === "escuro" ? "claro" : "escuro"));

const lista = document.querySelector("#lista-podcasts");
if (lista) {
  const resumo = document.querySelector("#resumo-catalogo");
  const vazio = document.querySelector("#estado-vazio");
  const modelo = document.querySelector("#modelo-podcast");
  const busca = document.querySelector("#busca-podcast");
  const categoria = document.querySelector("#categoria-podcast");
  const ordem = document.querySelector("#ordem-podcast");
  const filtros = document.querySelector("#filtros-categoria");
  const favoritosCheck = document.querySelector("#somente-favoritos");
  const dialogo = document.querySelector("#detalhe");
  const chaveFavoritos = "podcasts-favoritos";
  let podcasts = [];
  let categoriaBotao = "todas";
  function lerFavoritos() {
    try {
      const valor = JSON.parse(localStorage.getItem(chaveFavoritos) ?? "[]");
      return Array.isArray(valor) ? valor.filter(Number.isFinite) : [];
    } catch { return []; }
  }
  function criarCard(podcast, favoritos) {
    const card = modelo.content.firstElementChild.cloneNode(true);
    card.dataset.id = String(podcast.id);
    card.dataset.categoria = podcast.categoria;
    card.querySelector(".card-image").setAttribute("src", podcast.imagem);
    card.querySelector(".card-image").setAttribute("alt", podcast.alt);
    card.querySelector(".card-title").textContent = podcast.nome;
    card.querySelector(".card-description").textContent = podcast.descricao;
    card.querySelector(".card-meta").textContent = `${podcast.categoria} · desde ${podcast.ano} · ${podcast.local.cidade}/${podcast.local.estado}`;
    card.querySelector(".card-tags").textContent = `Tags: ${podcast.tags.join(", ")}`;
    const botao = card.querySelector('[data-acao="favorito"]');
    const salvo = favoritos.includes(podcast.id);
    botao.setAttribute("aria-pressed", String(salvo));
    botao.textContent = salvo ? "Remover favorito" : "Favoritar";
    return card;
  }
  function obterVisiveis() {
    const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
    const cat = categoria.value;
    const favoritos = lerFavoritos();
    return podcasts
      .filter(p => (cat === "todas" || p.categoria === cat) && (categoriaBotao === "todas" || p.categoria === categoriaBotao))
      .filter(p => !favoritosCheck.checked || favoritos.includes(p.id))
      .filter(p => `${p.nome} ${p.descricao} ${p.tags.join(" ")}`.toLocaleLowerCase("pt-BR").includes(termo))
      .toSorted((a, b) => ordem.value === "ano-recente" ? b.ano - a.ano : ordem.value === "ano-antigo" ? a.ano - b.ano : a.nome.localeCompare(b.nome, "pt-BR"));
  }
  function renderizar() {
    const visiveis = obterVisiveis();
    const favoritos = lerFavoritos();
    lista.replaceChildren(...visiveis.map(p => criarCard(p, favoritos)));
    lista.setAttribute("aria-busy", "false");
    vazio.hidden = visiveis.length !== 0;
    const somaAnos = visiveis.reduce((total, p) => total + p.ano, 0);
    const media = visiveis.length ? Math.round(somaAnos / visiveis.length) : 0;
    const ativos = visiveis.reduce((total, p) => total + (p.ativo ? 1 : 0), 0);
    resumo.textContent = `${visiveis.length} de ${podcasts.length} podcasts · ${ativos} ativos · ano médio de lançamento: ${media || "—"} · ${favoritos.length} favorito(s) salvo(s)`;
  }
  function criarFiltros(dados) {
    const categorias = [...new Set(dados.map(p => p.categoria))].toSorted((a,b) => a.localeCompare(b, "pt-BR"));
    for (const cat of categorias) {
      const opcao = document.createElement("option"); opcao.value = cat;
      opcao.textContent = cat.charAt(0).toLocaleUpperCase("pt-BR") + cat.slice(1);
      categoria.append(opcao);
      const botao = document.createElement("button");
      botao.type = "button"; botao.className = "filter-button"; botao.dataset.categoria = cat;
      botao.setAttribute("aria-pressed", "false");
      botao.textContent = opcao.textContent;
      filtros.append(botao);
    }
  }
  async function carregar() {
    try {
      const resposta = await fetch("./dados/podcasts.json");
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
      const dados = await resposta.json();
      if (!Array.isArray(dados)) throw new Error("Formato de catálogo inválido");
      podcasts = dados;
      criarFiltros(podcasts);
      renderizar();
    } catch (erro) {
      lista.setAttribute("aria-busy", "false");
      resumo.textContent = "Não foi possível carregar o catálogo.";
      vazio.hidden = false;
      vazio.textContent = `O catálogo não pôde ser carregado (${erro.message}). Atualize a página ou tente novamente mais tarde.`;
    }
  }
  [busca, categoria, ordem, favoritosCheck].forEach(el => el.addEventListener("input", renderizar));
  filtros.addEventListener("click", evento => {
    const botao = evento.target.closest("button[data-categoria]");
    if (!botao) return;
    categoriaBotao = botao.dataset.categoria;
    categoria.value = "todas";
    filtros.querySelectorAll("button[data-categoria]").forEach(item => {
      const ativo = item === botao;
      item.classList.toggle("ativo", ativo);
      item.setAttribute("aria-pressed", String(ativo));
    });
    renderizar();
  });
  lista.addEventListener("click", evento => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;
    const card = botao.closest(".podcast-card");
    const podcast = podcasts.find(p => p.id === Number(card.dataset.id));
    if (!podcast) return;
    if (botao.dataset.acao === "favorito") {
      const favoritos = lerFavoritos();
      const atualizados = favoritos.includes(podcast.id) ? favoritos.filter(id => id !== podcast.id) : [...favoritos, podcast.id];
      localStorage.setItem(chaveFavoritos, JSON.stringify(atualizados));
      renderizar();
    }
    if (botao.dataset.acao === "detalhes" && dialogo) {
      const img = dialogo.querySelector("img");
      img.setAttribute("src", podcast.imagem);
      img.setAttribute("alt", podcast.alt);
      dialogo.querySelector("h2").textContent = podcast.nome;
      dialogo.querySelector("[data-descricao]").textContent = podcast.detalhes;
      dialogo.querySelector("[data-local]").textContent = `Local: ${podcast.local.cidade}/${podcast.local.estado} · Ano: ${podcast.ano}`;
      dialogo.showModal();
    }
  });
  dialogo?.querySelector("[data-fechar]")?.addEventListener("click", () => dialogo.close());
  carregar();
}


const form = document.querySelector("#form-contato");
form?.addEventListener("submit", evento => {
  evento.preventDefault();
  for (const campo of form.elements) if (campo.willValidate) campo.setAttribute("aria-invalid", String(!campo.checkValidity()));
  const mensagem = document.querySelector("#mensagem-form");
  if (!form.checkValidity()) {
    mensagem.textContent = "Confira os campos destacados e os formatos exigidos.";
    form.querySelector(":invalid")?.focus(); return;
  }
  const dados = Object.fromEntries(new FormData(form));
  mensagem.textContent = `Indicação validada nesta demonstração: ${dados.podcast}. Nenhum dado foi enviado a um servidor.`;
  form.reset();
  form.querySelectorAll('[aria-invalid="false"]').forEach(campo => campo.removeAttribute("aria-invalid"));
});
