// Jogos que rodam no navegador: id do documento no Firestore -> página do jogo.
// Ao adicionar um jogo, crie a pasta com o index.html dentro da pasta jogos.
const jogosDisponiveis = {
    pokemon: "jogos/pokemon/index.html",
    mario: "jogos/mario/index.html",
    pacman: "jogos/pacman/index.html",
    pokemonEmerald: "jogos/pokemonEmerald/index.html",
    minecraft: "jogos/mine/index.html",
    tetris: "jogos/tetris/index.html"
};

const botaoJogar = document.getElementById("btn-jogar");

export function ehJogavel(idJogo) {
    return Object.hasOwn(jogosDisponiveis, idJogo);
}

// Mostra o botão "Jogar agora" só para os jogos que têm página própria
export function prepararBotaoJogar(idJogo) {
    botaoJogar.style.display = ehJogavel(idJogo) ? "block" : "none";
    botaoJogar.onclick = () => {
        if (ehJogavel(idJogo)) {
            window.location.href = jogosDisponiveis[idJogo];
        }
    };
}
