# PUC_GAMES

*"A logo do projeto está na pasta public/imagensJOGOS"*

| Nome            |Usuário GitHub     | Responsabilidade |
|-----------------|-------------------|------------------|
|Luis Guilherme   | @luisguilherme626 | Misto            |
|Matheus Galdino  | @matheussgaldino  | Misto            |
| Leandro Lemos   | @leandrolemosraia | Misto            |


## Tecnologias
- HTML5
- CSS
- JavaScript (módulos ES)
- Cloud Firestore (banco de dados)
- Firebase Hosting (publicação)

## Como executar

1. Clone o repositório: `git clone https://github.com/leandrolemosraia/PDAW1.git`
2. Abra a pasta no VS Code
3. Clique com o botão direito em `public/index.html` e escolha **Open with Live Server**

Abrir o arquivo com duplo clique não funciona: o navegador bloqueia os módulos em `file://`.

Na primeira execução, com o banco vazio, o site mostra o botão **Importar catálogo inicial**, que grava os 23 jogos no Firestore.

## Estrutura de pastas

```
PDAW1/
├── public/
│   ├── index.html
│   ├── css/
│   │   ├── style.css
│   │   └── modal.css
│   ├── js/
│   │   ├── firebase.js          configuração e conexão
│   │   ├── app.js               CRUD, filtros e favoritos
│   │   ├── jogar.js             jogos que rodam no navegador
│   │   └── catalogo-inicial.js  carga inicial da coleção jogos
│   ├── imagensJOGOS/
│   └── jogos/
├── firebase.json
├── .firebaserc
└── firestore.rules
```

## Modelo de dados (Firestore)

### Coleção `jogos`

O id é gerado pelo Firestore. Só os jogos do catálogo inicial têm id fixo (ex.: `tetris`), usado pelo `jogar.js` para achar a página do jogo.

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | string | 1 a 80 caracteres |
| `classes` | array de strings | 1 a 10 categorias, sem acento (ex.: `["rpg", "acao"]`) |
| `nota` | number | 0 a 10 |
| `preco` | number | em reais, 0 a 9999 (0 = grátis) |
| `descricao` | string | 1 a 1000 caracteres |
| `resenha` | string | até 1000 caracteres |
| `imagem` | string | link `https://` ou caminho em `imagensJOGOS/` |
| `criadoEm` | timestamp | hora do servidor, não muda na edição |

### Coleção `favoritos`

O id é `visitante_jogoId`, o que impede favoritos repetidos.

| Campo | Tipo | Regra |
|---|---|---|
| `visitante` | string | código aleatório do navegador (36 caracteres) |
| `jogoId` | string | id de um documento existente em `jogos` |
| `criadoEm` | timestamp | hora do servidor |

O `localStorage` guarda apenas o código do visitante, para o site saber quais favoritos são dele.

## Regras de segurança

As regras estão em `firestore.rules` e validam campos, tipos e limites no servidor. Como o projeto não tem login, qualquer visitante pode cadastrar, editar e excluir jogos. Em um sistema real, isso seria restrito com o Firebase Authentication.

## Publicação

```
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules,hosting
```
