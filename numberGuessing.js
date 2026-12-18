// const { relative } = require("path")
// const readline = require("readline")

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

// rl.question("Enter your name: ", (name) => {
//     console.log(`Your name is ${name}`)
// })

const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

let computerGuess = Math.floor(Math.random() * 100) + 1

function startGame() {
    rl.question("Enter your guess: ", (userGuess) => {
        if(userGuess < computerGuess) {
            console.log("Too Low, try again")
            startGame()
        } else if (userGuess > computerGuess) {
            console.log("Too High, try again")
            startGame()
        } else {
            console.log("You are the winner")
            rl.close()
        }
    })

}    

startGame()