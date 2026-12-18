
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const randomNumber = Math.floor(Math.random() * 100) + 1;

let attempts = 0;

console.log("\n===== NUMBER GUESSING GAME =====");
console.log("I have selected a number between 1 and 100.");
console.log("Try to guess it!\n");

function askGuess() {
    rl.question("Enter your guess: ", (input) => {

        const guess = Number(input);

        if (input.trim() === "" || !Number.isInteger(guess)) {
            console.log("Please enter a valid whole number!\n");
            askGuess();
            return;
        }

        attempts++;

        if (guess < 1 || guess > 100) {
            console.log("Number must be between 1 and 100!\n");
            askGuess();
        } 
        else if (guess < randomNumber) {
            console.log("Too low! Try a higher number.\n");
            askGuess();
        } 
        else if (guess > randomNumber) {
            console.log("Too high! Try a lower number.\n");
            askGuess();
        } 
        else {
            console.log("\nCongratulations! You guessed the number!");
            console.log(`Correct number: ${randomNumber}`);
            console.log(`Total attempts: ${attempts}`);
            rl.close();
        }
    });
}

askGuess();
