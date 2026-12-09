import { db } from "./firebase.js";
import { catalogoInicial } from "./catalogo-inicial.js";
import { ehJogavel, prepararBotaoJogar } from "./jogar.js";
import {
    collection, doc, addDoc, setDoc, updateDoc, deleteDoc, writeBatch,
    onSnapshot, query, where, orderBy, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";

const jogosRef = collection(db, "jogos");
const favoritosRef = collection(db, "favoritos");

// Cópias em memória do que está no Firestore. Só o onSnapshot altera estas variáveis.
let jogos = {};
let favoritos = new Set();
let jogosCarregados = false;

// O site não tem login: este código aleatório só diz de qual navegador é cada favorito.
// Os favoritos em si ficam no Firestore.

if (window.location.href.toLowerCase().includes("adm")) {
    document.body.classList.add("modo-adm");
}
function obterIdVisitante() {
    let id = localStorage.getItem("visitanteId");
    if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem("visitanteId", id);
    }
    return id;
}
const visitanteId = obterIdVisitante();

function avisarErro(acao, erro) {
    console.error(`Erro ao ${acao}:`, erro);
    alert(`Não foi possível ${acao}. Verifique a conexão e as regras do Firestore.`);
}

// ==========================================
// MODAL DE DETALHES DO JOGO
// ==========================================
const modal = document.getElementById("modal-jogo");
const botaoFechar = document.getElementById("fecharModal");

const modalTitle = document.getElementById("modal-title");
const modalRating = document.getElementById("modal-rating");
const modalDescription = document.getElementById("modal-description");
const modalReview = document.getElementById("modal-review");
const modalPreco = document.getElementById("modal-preco");
const modalImage = document.getElementById("modal-image");

let idJogoAberto = null;

function formatarPreco(preco) {
    return preco === 0 ? "Grátis" : `R$ ${preco.toFixed(2).replace(".", ",")}`;
}

function formatarNota(nota) {
    return `${nota.toFixed(1).replace(".", ",")}/10`;
}

function preencherModal(idJogo) {
    const infoJogo = jogos[idJogo];
    const preco = formatarPreco(infoJogo.preco);

    modalTitle.textContent = infoJogo.nome;
    modalRating.textContent = formatarNota(infoJogo.nota);
    modalPreco.dataset.precoBrl = preco;
    modalPreco.textContent = preco;
    modalDescription.textContent = infoJogo.descricao;
    modalReview.textContent = infoJogo.resenha;
    modalImage.src = infoJogo.imagem;
    modalImage.alt = "Capa de " + infoJogo.nome;

    prepararBotaoJogar(idJogo);
    atualizarBotaoFavoritar();
}

function abrirModal(idJogo) {
    idJogoAberto = idJogo;
    preencherModal(idJogo);
    modal.showModal();
}

if (botaoFechar && modal) {
    botaoFechar.addEventListener("click", () => {
        modal.close();
    });
}

if (modal) {
    modal.addEventListener("click", (event) => {
        const rect = modal.getBoundingClientRect();
        const clicouFora = (
            event.clientY < rect.top ||
            event.clientY > rect.bottom ||
            event.clientX < rect.left ||
            event.clientX > rect.right
        );
        if (clicouFora) {
            modal.close();
        }
    });
}

// ==========================================
// FILTROS (MENU DE CLASSES + BUSCA + FAVORITOS)
// ==========================================
let classeAtual = "todos";
let termoBusca = "";
let mostrandoFavoritos = false;

const botaoFavoritos = document.getElementById("ver-favoritos");
const inputPesquisa = document.getElementById("pesquisa-jogos");
const mensagemVazia = document.getElementById("mensagem-vazia");

function normalizarTexto(texto) {
    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function jogoPertenceAClasse(infoJogo, classeBuscada) {
    if (!classeBuscada || classeBuscada === "todos" || classeBuscada === "inicio") {
        return true;
    }
    if (!infoJogo) return false;

    const listaClasses = Array.isArray(infoJogo.classes)
        ? infoJogo.classes.map(normalizarTexto)
        : [];

    return listaClasses.includes(classeBuscada);
}

function jogoCorrespondeABusca(infoJogo, buscaNormalizada) {
    if (!buscaNormalizada) return true;
    if (!infoJogo) return false;

    const textoPesquisavel = normalizarTexto([
        infoJogo.nome,
        ...(infoJogo.classes || []),
        infoJogo.descricao,
        infoJogo.resenha
    ].join(" "));

    return textoPesquisavel.includes(buscaNormalizada);
}

function aplicarFiltros() {
    let visiveis = 0;

    document.querySelectorAll(".card-jogo").forEach(card => {
        const idJogo = card.dataset.jogo;
        const infoJogo = jogos[idJogo];

        const passaNaClasse = jogoPertenceAClasse(infoJogo, classeAtual);
        const passaNosFavoritos = !mostrandoFavoritos || favoritos.has(idJogo);
        const passaNaBusca = jogoCorrespondeABusca(infoJogo, termoBusca);

        const exibir = passaNaClasse && passaNosFavoritos && passaNaBusca;
        card.style.display = exibir ? "" : "none";

        if (exibir) visiveis++;
    });

    if (mensagemVazia && jogosCarregados) {
        mensagemVazia.textContent = "Nenhum jogo encontrado para este filtro.";
        mensagemVazia.style.display = visiveis === 0 && Object.keys(jogos).length > 0 ? "block" : "none";
    }
}

function obterItensMenuLateral() {
    return Array.from(document.querySelectorAll(".sidebar .menu a, [data-classe]"));
}

function filtrarPorClasse(classe, elementoClicado = null) {
    classeAtual = normalizarTexto(classe) || "todos";

    if (mostrandoFavoritos) {
        mostrandoFavoritos = false;
        if (botaoFavoritos) {
            botaoFavoritos.classList.remove("ativo");
        }
    }

    const itensMenu = obterItensMenuLateral();
    itensMenu.forEach(item => item.classList.remove("ativo"));

    if (elementoClicado) {
        elementoClicado.classList.add("ativo");
    } else {
        const correspondente = itensMenu.find(item => {
            const valor = normalizarTexto(item.dataset.classe || item.textContent);
            return valor === classeAtual;
        });
        if (correspondente) correspondente.classList.add("ativo");
    }

    aplicarFiltros();
    if (modal && modal.open) {
        modal.close();
    }
}

function inicializarMenuClasses() {
    const itensMenu = obterItensMenuLateral();

    itensMenu.forEach(item => {
        item.addEventListener("click", (event) => {
            if (item.tagName === "A") {
                event.preventDefault();
            }

            const classeEscolhida = item.dataset.classe || item.textContent;
            const classeNormalizada = normalizarTexto(classeEscolhida);

            if (classeAtual === classeNormalizada && classeNormalizada !== "todos") {
                filtrarPorClasse("todos");
            } else {
                filtrarPorClasse(classeNormalizada, item);
            }
        });
    });
}

if (inputPesquisa) {
    inputPesquisa.addEventListener("input", (event) => {
        termoBusca = normalizarTexto(event.target.value);
        aplicarFiltros();
    });
}

// Botão de recolher/expandir menu lateral
const botaoToggleMenu = document.getElementById("toggle-menu");
const layoutContainer = document.querySelector(".layout-container");

if (botaoToggleMenu && layoutContainer) {
    botaoToggleMenu.addEventListener("click", () => {
        layoutContainer.classList.toggle("menu-recolhido");
    });
}

if (botaoFavoritos) {
    botaoFavoritos.addEventListener("click", () => {
        mostrandoFavoritos = !mostrandoFavoritos;
        botaoFavoritos.classList.toggle("ativo", mostrandoFavoritos);
        aplicarFiltros();

        if (modal && modal.open) {
            modal.close();
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarMenuClasses);
} else {
    inicializarMenuClasses();
}

// ==========================================
// READ: JOGOS EM TEMPO REAL
// ==========================================
const listaJogos = document.getElementById("lista-jogos");
const catalogoVazio = document.getElementById("catalogo-vazio");

function criarCard(idJogo, infoJogo) {
    const card = document.createElement("div");
    card.className = ehJogavel(idJogo) ? "card-jogo card-jogavel" : "card-jogo";
    card.dataset.jogo = idJogo;

    const conteudo = document.createElement("div");
    conteudo.className = "card-content";

    const imagem = document.createElement("img");
    imagem.className = "molduraJOGO";
    imagem.src = infoJogo.imagem;
    imagem.alt = infoJogo.nome;

    conteudo.appendChild(imagem);
    card.appendChild(conteudo);
    card.addEventListener("click", () => abrirModal(idJogo));
    return card;
}

onSnapshot(query(jogosRef, orderBy("nome")), (snapshot) => {
    jogos = {};
    listaJogos.innerHTML = "";
    snapshot.forEach((documento) => {
        jogos[documento.id] = documento.data();
        listaJogos.appendChild(criarCard(documento.id, documento.data()));
    });

    // Sem internet, o primeiro resultado vem vazio do cache: continua em "Carregando"
    if (!snapshot.empty || !snapshot.metadata.fromCache) {
        jogosCarregados = true;
    }
    catalogoVazio.style.display = jogosCarregados && snapshot.empty ? "block" : "none";
    aplicarFiltros();

    // Se outra pessoa alterou ou excluiu o jogo que está aberto, o modal acompanha
    if (modal.open) {
        if (jogos[idJogoAberto]) {
            preencherModal(idJogoAberto);
        } else {
            modal.close();
        }
    }
}, (erro) => {
    console.error("Erro ao carregar os jogos:", erro);
    mensagemVazia.textContent = "Não foi possível carregar os jogos. Verifique as regras do Firestore.";
    mensagemVazia.style.display = "block";
});

// Preenche a coleção com o catálogo inicial (o botão só aparece com o banco vazio)
const botaoImportar = document.getElementById("btn-importar");

botaoImportar.addEventListener("click", async () => {
    botaoImportar.disabled = true;
    try {
        const lote = writeBatch(db);
        Object.entries(catalogoInicial).forEach(([id, jogo]) => {
            lote.set(doc(db, "jogos", id), { ...jogo, criadoEm: serverTimestamp() });
        });
        await lote.commit();
    } catch (erro) {
        avisarErro("importar o catálogo", erro);
    } finally {
        botaoImportar.disabled = false;
    }
});

// ==========================================
// CREATE E UPDATE: FORMULÁRIO DE JOGO
// ==========================================
const modalForm = document.getElementById("modal-form");
const formJogo = document.getElementById("form-jogo");
const tituloForm = document.getElementById("titulo-form");
const botaoSalvar = document.getElementById("btn-salvar");
const IMAGEM_PADRAO = "imagensJOGOS/PUCGAMES.png";

let idEmEdicao = null; // null = jogo novo

function abrirFormulario(idJogo = null) {
    idEmEdicao = idJogo;
    formJogo.reset();
    tituloForm.textContent = idJogo ? "Editar jogo" : "Novo jogo";

    if (idJogo) {
        const jogo = jogos[idJogo];
        const campos = formJogo.elements;
        campos.nome.value = jogo.nome;
        campos.classes.value = jogo.classes.join(", ");
        campos.nota.value = jogo.nota;
        campos.preco.value = jogo.preco;
        campos.imagem.value = jogo.imagem;
        campos.descricao.value = jogo.descricao;
        campos.resenha.value = jogo.resenha;
    }
    modalForm.showModal();
}

function lerFormulario() {
    const campos = formJogo.elements;
    return {
        nome: campos.nome.value.trim(),
        classes: campos.classes.value.split(",").map(normalizarTexto).filter(Boolean),
        nota: Number(campos.nota.value),
        preco: Number(campos.preco.value),
        imagem: campos.imagem.value.trim() || IMAGEM_PADRAO,
        descricao: campos.descricao.value.trim(),
        resenha: campos.resenha.value.trim()
    };
}

document.getElementById("btn-novo-jogo").addEventListener("click", () => abrirFormulario());
document.getElementById("btn-cancelar").addEventListener("click", () => modalForm.close());

formJogo.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const dados = lerFormulario();
    if (!dados.nome || !dados.descricao || dados.classes.length === 0 || dados.classes.length > 10) {
        alert("Preencha o nome, a descrição e de 1 a 10 categorias.");
        return;
    }

    botaoSalvar.disabled = true;
    try {
        if (idEmEdicao) {
            await updateDoc(doc(db, "jogos", idEmEdicao), dados);
        } else {
            await addDoc(jogosRef, { ...dados, criadoEm: serverTimestamp() });
        }
        modalForm.close();
    } catch (erro) {
        avisarErro("salvar o jogo", erro);
    } finally {
        botaoSalvar.disabled = false;
    }
});

// ==========================================
// EDITAR E EXCLUIR (DELETE) PELO MODAL DO JOGO
// ==========================================
document.getElementById("btn-editar").addEventListener("click", () => {
    modal.close();
    abrirFormulario(idJogoAberto);
});

document.getElementById("btn-excluir").addEventListener("click", async () => {
    const idJogo = idJogoAberto;
    if (!confirm(`Excluir "${jogos[idJogo].nome}" para todos os usuários?`)) return;
    try {
        await deleteDoc(doc(db, "jogos", idJogo));
    } catch (erro) {
        avisarErro("excluir o jogo", erro);
    }
});

// ==========================================
// FAVORITOS (antes: localStorage)
// ==========================================
const botaoFavoritar = document.getElementById("favoritarModal");

function atualizarBotaoFavoritar() {
    botaoFavoritar.textContent = favoritos.has(idJogoAberto) ? "♥" : "♡";
}

onSnapshot(query(favoritosRef, where("visitante", "==", visitanteId)), (snapshot) => {
    favoritos = new Set(snapshot.docs.map((documento) => documento.data().jogoId));
    atualizarBotaoFavoritar();
    aplicarFiltros();
}, (erro) => console.error("Erro ao carregar os favoritos:", erro));

botaoFavoritar.addEventListener("click", async () => {
    const jogoId = idJogoAberto;
    // O id combina visitante e jogo, então o mesmo favorito nunca é gravado duas vezes
    const favoritoRef = doc(db, "favoritos", `${visitanteId}_${jogoId}`);
    try {
        if (favoritos.has(jogoId)) {
            await deleteDoc(favoritoRef);
        } else {
            await setDoc(favoritoRef, { visitante: visitanteId, jogoId, criadoEm: serverTimestamp() });
        }
    } catch (erro) {
        avisarErro("atualizar o favorito", erro);
    }
});

// ==========================================
// CONVERSÃO PARA DÓLAR (R$ <-> US$)
// ==========================================
(() => {
    let emDolar = false;
    let cotacaoDolar = 5.67;

    async function atualizarCotacaoDolar() {
        try {
            const resposta = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL");
            if (!resposta.ok) return;
            const dados = await resposta.json();
            const valorApi = parseFloat(dados?.USDBRL?.bid);
            if (!Number.isNaN(valorApi) && valorApi > 0) {
                cotacaoDolar = valorApi;
            }
        } catch (_) {
        }
    }

    function extrairValorEmReal(texto) {
        const limpo = texto
            .replace(/R\$/gi, "")
            .replace(/\s+/g, "")
            .replace(/\./g, "")
            .replace(",", ".");
        return parseFloat(limpo);
    }

    function formatarParaDolar(valorEmReal) {
        const convertido = valorEmReal / cotacaoDolar;
        return `US$ ${convertido.toFixed(2).replace(".", ",")}`;
    }

    function obterElementoPreco(container) {
        const seletorDireto = container.querySelector("#modal-preco, .preco, .card-preco, [data-preco]");
        if (seletorDireto) return seletorDireto;

        const candidatos = container.querySelectorAll("span, p, strong, small, div");
        for (const el of candidatos) {
            if (el.children.length === 0) {
                const texto = el.textContent.trim();
                if (/^(R\$|US\$)/i.test(texto)) {
                    return el;
                }
            }
        }
        return null;
    }

    function aplicarMoedaNoElemento(elementoPreco) {
        if (!elementoPreco) return;

        if (!elementoPreco.dataset.precoBrl) {
            elementoPreco.dataset.precoBrl = elementoPreco.textContent.trim();
        }

        const textoOriginal = elementoPreco.dataset.precoBrl;

        if (!emDolar) {
            elementoPreco.textContent = textoOriginal;
            return;
        }

        const valorNumerico = extrairValorEmReal(textoOriginal);
        if (Number.isNaN(valorNumerico) || valorNumerico <= 0) {
            elementoPreco.textContent = textoOriginal;
            return;
        }

        elementoPreco.textContent = formatarParaDolar(valorNumerico);
    }

    function atualizarPrecosNaTela() {
        document.querySelectorAll(".card-jogo").forEach((card) => {
            const elementoPreco = obterElementoPreco(card);
            aplicarMoedaNoElemento(elementoPreco);
        });

        const modalEl = document.getElementById("modal-jogo");
        if (modalEl) {
            const precoModal = obterElementoPreco(modalEl);
            aplicarMoedaNoElemento(precoModal);
        }
    }

    function configurarObservadorModal() {
        const modalEl = document.getElementById("modal-jogo");
        if (!modalEl) return;

        const observador = new MutationObserver(() => {
            if (!emDolar) return;
            const precoModal = obterElementoPreco(modalEl);
            if (!precoModal) return;
            const textoAtual = precoModal.textContent.trim();
            if (/^R\$/i.test(textoAtual)) {
                precoModal.dataset.precoBrl = textoAtual;
                aplicarMoedaNoElemento(precoModal);
            }
        });

        observador.observe(modalEl, {
            attributes: true,
            attributeFilter: ["open"],
            childList: true,
            subtree: true
        });
    }

    function iniciarConversorMoeda() {
        const botaoMoeda = document.getElementById("btn-converter-moeda");
        if (!botaoMoeda) return;

        atualizarCotacaoDolar();
        configurarObservadorModal();

        botaoMoeda.addEventListener("click", () => {
            emDolar = !emDolar;
            botaoMoeda.setAttribute("aria-pressed", String(emDolar));
            botaoMoeda.classList.toggle("ativo-usd", emDolar);
            botaoMoeda.textContent = emDolar ? "US$" : "R$";
            atualizarPrecosNaTela();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarConversorMoeda);
    } else {
        iniciarConversorMoeda();
    }
})();
