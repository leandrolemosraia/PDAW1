// Catálogo inicial: só é usado uma vez, para preencher a coleção "jogos" quando
// ela está vazia. Depois disso, quem manda é o Firestore.
export const catalogoInicial = {
    pokemon: {
        nome: "Pokemon FireRed",
        classes: ["rpg", "aventura", "classicos"],
        nota: 9.3,
        preco: 109.9,
        descricao: "Pokemon FireRed é um RPG no mapa de Kanto. O jogador pode explorar diferentes cidades, capturar Pokemon, enfrentar treinadores.",
        resenha: "Um dos jogos mais clássicos da franquia Pokemon, com exploração, batalhas por turnos, evolução dos Pokemon e uma grande variedade de criaturas.",
        imagem: "imagensJOGOS/PokemonFireRed.jpg"
    },
    mario: {
        nome: "Super Mario Bros",
        classes: ["plataforma", "aventura", "classicos"],
        nota: 9.5,
        preco: 150,
        descricao: "Super Mario Bros é um jogo de plataforma clássico onde o jogador controla Mario para salvar a Princesa Peach.",
        resenha: "Um dos jogos mais icônicos da história dos videojogos, com desafios divertidos e uma jogabilidade que se tornou uma referência para muitos jogos subsequentes.",
        imagem: "imagensJOGOS/Mario.jfif"
    },
    pacman: {
        nome: "Pacman",
        classes: ["arcade", "classicos", "quebra-cabeca"],
        nota: 9,
        preco: 10.99,
        descricao: "Pacman é um jogo de arcade clássico onde o jogador controla um personagem amarelo enquanto evita fantasmas.",
        resenha: "Um dos jogos mais icônicos da história dos videojogos, com uma jogabilidade simples mas envolvente e uma identidade visual distintiva.",
        imagem: "imagensJOGOS/Pacman.png"
    },
    assasins: {
        nome: "Assassin's Creed Shadows",
        classes: ["acao", "aventura", "mundo aberto"],
        nota: 9.5,
        preco: 349.99,
        descricao: "Assassin's Creed Shadows é um jogo de ação e aventura ambientado na era dos samurais. O jogador assume o papel de um assassino habilidoso em um mundo aberto.",
        resenha: "O jogo oferece uma experiência imersiva com combates intensos, exploração de um mundo aberto e uma narrativa envolvente que mistura história e ficção.",
        imagem: "imagensJOGOS/Assassins_Creed_shadows.jpg"
    },
    eld: {
        nome: "Elden Ring",
        classes: ["acao", "rpg", "mundo aberto", "virais"],
        nota: 9.8,
        preco: 249.99,
        descricao: "Elden Ring é um RPG de ação em mundo aberto desenvolvido pela FromSoftware. O jogador explora um vasto mundo cheio de desafios e inimigos poderosos.",
        resenha: "O jogo é conhecido por sua dificuldade, combate estratégico e exploração profunda. Com uma narrativa envolvente e um mundo interconectado.",
        imagem: "imagensJOGOS/Elden_Ring.jpg"
    },
    rdr: {
        nome: "Red Dead Redemption 2",
        classes: ["acao", "aventura", "mundo aberto"],
        nota: 9.7,
        preco: 249.99,
        descricao: "Red Dead Redemption 2 é um jogo de mundo aberto ambientado no velho oeste. O seu personagem principal é Arthur Morgan, fora da lei e membro de uma gangue.",
        resenha: "O jogo tem uma boa narrativa com bons gráficos e mecânicas únicas com um mundo aberto muito rico em detalhes.",
        imagem: "imagensJOGOS/RDR2.jpg"
    },
    mhunter: {
        nome: "Monster Hunter Wilds",
        classes: ["acao", "rpg", "aventura", "multiplayer"],
        nota: 9.7,
        preco: 169.99,
        descricao: "Monster Hunter Wilds é um jogo de ação e aventura onde os jogadores assumem o papel de caçadores de monstros em um mundo selvagem.",
        resenha: "O jogo oferece uma experiência de caça intensa com mecânicas de combate estratégico e uma variedade de monstros para enfrentar.",
        imagem: "imagensJOGOS/Monster_Hunter_Wilds.png"
    },
    pokemonEmerald: {
        nome: "Pokemon Emerald",
        classes: ["rpg", "aventura", "classicos"],
        nota: 9.5,
        preco: 249.99,
        descricao: "Pokemon Emerald é um jogo de RPG da série Pokemon que oferece uma experiência envolvente com novos personagens e uma narrativa aprimorada.",
        resenha: "O jogo mantém o espírito da série original enquanto adiciona novos elementos e desafios para os fãs.",
        imagem: "imagensJOGOS/Pokemon_Emerald.jpg"
    },
    cs: {
        nome: "Counter Strike",
        classes: ["acao", "multiplayer", "tiro", "fps", "virais"],
        nota: 9.6,
        preco: 0,
        descricao: "Counter Strike é um jogo de tiro em primeira pessoa focado em combates entre equipes. Os jogadores assumem o papel de terroristas ou contra-terroristas.",
        resenha: "O jogo é conhecido por sua jogabilidade competitiva, mapas estratégicos e uma comunidade ativa de jogadores.",
        imagem: "imagensJOGOS/CS2.jpg"
    },
    pjctzomboid: {
        nome: "Project Zomboid",
        classes: ["terror", "sobrevivencia", "indie", "multiplayer"],
        nota: 9.4,
        preco: 80,
        descricao: "Project Zomboid é um jogo de sobrevivência em mundo aberto onde os jogadores devem sobreviver a um apocalipse zumbi.",
        resenha: "O jogo oferece uma experiência desafiadora com mecânicas de sobrevivência, construção de abrigos e combate contra hordas de zumbis.",
        imagem: "imagensJOGOS/Project_Zomboid.jpg"
    },
    Terraria: {
        nome: "Terraria",
        classes: ["aventura", "sobrevivencia", "indie", "sandbox"],
        nota: 9.5,
        preco: 49.99,
        descricao: "Terraria mistura exploração, construção, sobrevivência e combate em um mundo 2D gerado proceduralmente.",
        resenha: "A enorme quantidade de possibilidades torna Terraria um jogo bastante aberto e exploratório.",
        imagem: "imagensJOGOS/Terraria.png"
    },
    needfor: {
        nome: "Need for Speed Heat",
        classes: ["direcao", "corrida", "esportes"],
        nota: 8.5,
        preco: 129.99,
        descricao: "Need for Speed Heat é um jogo de corrida que mistura corridas oficiais durante o dia com disputas ilegais durante a noite.",
        resenha: "Um jogo focado em velocidade, personalização de carros e corridas em mundo aberto.",
        imagem: "imagensJOGOS/Need_for_Speed_Heat.png"
    },
    gtav: {
        nome: "Grand Theft Auto V",
        classes: ["acao", "aventura", "multiplayer", "virais", "mundo aberto"],
        nota: 9.5,
        preco: 89.9,
        descricao: "GTA V apresenta um enorme mundo aberto e acompanha três protagonistas com histórias conectadas.",
        resenha: "O mundo aberto, a variedade de atividades e a campanha são alguns dos principais elementos do jogo.",
        imagem: "imagensJOGOS/Grand_Theft_Auto_V.png"
    },
    forza: {
        nome: "Forza Horizon 6",
        classes: ["direcao", "corrida", "esportes", "simulacao", "mundo aberto"],
        nota: 9,
        preco: 149.99,
        descricao: "Forza Horizon 6 é um jogo de corrida em mundo aberto focado em carros, exploração e competição.",
        resenha: "Uma experiência voltada para quem gosta de dirigir, explorar e personalizar veículos.",
        imagem: "imagensJOGOS/Forza_Horizon_6.jpg"
    },
    dmc5: {
        nome: "Devil May Cry 5",
        classes: ["acao"],
        nota: 9.2,
        preco: 49.99,
        descricao: "Devil May Cry 5 é um jogo de ação focado em combates rápidos e estilizados contra diversos inimigos.",
        resenha: "O sistema de combate é o grande destaque, permitindo criar sequências de ataques bastante variadas.",
        imagem: "imagensJOGOS/Devil_May_Cry_5.jpg"
    },
    ark: {
        nome: "ARK: Survival Ascended",
        classes: ["sobrevivencia", "aventura", "acao", "multiplayer"],
        nota: 8.5,
        preco: 150,
        descricao: "ARK: Survival Ascended coloca o jogador em um ambiente selvagem onde é necessário sobreviver, construir e domesticar criaturas.",
        resenha: "A possibilidade de explorar o mundo e interagir com diversas criaturas é um dos principais atrativos.",
        imagem: "imagensJOGOS/Ark_Survival_Ascended.jpg"
    },
    bf: {
        nome: "Battlefield 1",
        classes: ["acao", "multiplayer", "tiro", "fps"],
        nota: 9,
        preco: 149.99,
        descricao: "Battlefield 1 é um jogo de tiro em primeira pessoa ambientado na Primeira Guerra Mundial.",
        resenha: "O jogo se destaca pelas grandes batalhas, veículos e mapas amplos.",
        imagem: "imagensJOGOS/Battlefield_1.png"
    },
    metro: {
        nome: "Metro Exodus",
        classes: ["terror", "acao", "sobrevivencia", "tiro", "fps"],
        nota: 9,
        preco: 49.99,
        descricao: "Metro Exodus é um jogo de tiro e sobrevivência ambientado em um mundo pós-apocalíptico.",
        resenha: "A combinação de exploração, combate e sobrevivência cria uma experiência bastante imersiva.",
        imagem: "imagensJOGOS/Metro_Exodus.png"
    },
    spiderman: {
        nome: "Spider-Man 2",
        classes: ["acao", "aventura", "mundo aberto"],
        nota: 9.2,
        preco: 249.99,
        descricao: "Spider-Man 2 coloca o jogador no controle de Peter Parker e Miles Morales em uma aventura pela cidade de Nova York.",
        resenha: "O deslocamento pela cidade e os combates são alguns dos pontos centrais da experiência.",
        imagem: "imagensJOGOS/Spider-Man_2_2023.jpg"
    },
    nomansky: {
        nome: "No Man's Sky",
        classes: ["aventura", "sobrevivencia", "simulacao", "sandbox", "mundo aberto"],
        nota: 9,
        preco: 189.99,
        descricao: "No Man's Sky permite explorar um universo praticamente infinito com planetas, criaturas e recursos diferentes.",
        resenha: "Um jogo focado em exploração, sobrevivência, construção e descoberta.",
        imagem: "imagensJOGOS/No_man_sky.jpg"
    },
    factorio: {
        nome: "Factorio",
        classes: ["estrategia", "simulacao", "indie", "sandbox"],
        nota: 9.5,
        preco: 49.99,
        descricao: "Factorio é um jogo de estratégia e automação no qual o jogador constrói e administra uma fábrica cada vez mais complexa.",
        resenha: "A evolução gradual das fábricas e a necessidade de otimizar processos são o grande destaque.",
        imagem: "imagensJOGOS/factorio.jpg"
    },
    minecraft: {
        nome: "Minecraft",
        classes: ["sobrevivencia", "aventura", "multiplayer", "virais", "sandbox", "mundo aberto"],
        nota: 9,
        preco: 119.99,
        descricao: "Minecraft é um jogo de sobrevivência e construção no qual o jogador explora um mundo gerado proceduralmente.",
        resenha: "A liberdade criativa e a possibilidade de construir qualquer coisa são os principais destaques.",
        imagem: "imagensJOGOS/Minecraft.jfif"
    },
    tetris: {
        nome: "Tetris",
        classes: ["quebra-cabeca", "puzzle", "classicos"],
        nota: 9,
        preco: 49.99,
        descricao: "Tetris é um jogo de quebra-cabeça no qual o jogador organiza peças em linhas para eliminá-las.",
        resenha: "Um clássico que se mantém popular por sua simplicidade e desafio constante.",
        imagem: "imagensJOGOS/Tetris.jfif"
    }
};
