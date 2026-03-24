// Variáveis que guardam os pontos (precisam ser 'let' para permitir a soma)
let winsCount = 0
let lossesCount = 0

// Referências aos IDs do HTML para podermos alterar os valores na tela
const marketDisplay = document.querySelector(`#market-live`)
const winsDisplay = document.querySelector(`#wins`)
const lossesDisplay = document.querySelector(`#losses`)

function optionUser(humanChoice) {
     const marketChoice = optionMarket() // essa linha chama a função optionMarket para gerar a escolha do mercado, que é aleatória, e armazena essa escolha na variável marketChoice. A função optionUser recebe como parâmetro a escolha do usuário, que é passada quando o usuário clica em um dos botões (call, put ou hold), e depois chama a função playTheGame passando a escolha do usuário e a escolha do mercado como argumentos.

    playTheGame(humanChoice, marketChoice)

}

function optionMarket () {
    const choices = [`call`, `put`, `hold`]
    // Gera um índice aleatório entre 0 e 2 para escolher uma palavra do array, no caso call-put-hold
    const randomOption = Math.floor(Math.random() * 3) 

    return choices[randomOption];
}

function playTheGame (human, market) {

    const emojiMap = {
        "call": "⬆️",
        "hold": "➡️",
        "put": "⬇️"
    }

   // Atualiza o texto do mercado no HTML com o resultado do sorteio
   marketDisplay.innerText = emojiMap[market] // Aqui, o código acessa o objeto emojiMap usando a chave market para obter o emoji correspondente à escolha do mercado e atualiza o conteúdo do elemento HTML com id "market-live" para exibir esse emoji.
   // Regra: se a escolha for igual ao mercado, soma Profit, senão soma Loss
   if (human === market) {
    winsCount++
    winsDisplay.innerText = winsCount // Atualiza o número de vitórias no HTML
   } else {
       lossesCount++
       lossesDisplay.innerText = lossesCount // Atualiza o número de derrotas no HTML
   }
   }


