const DEBUG = true; // Change to false for the final game without revealing the secret.
const MAX_ATTEMPTS = 7;
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

let wins = 0;
let losses = 0;
let bestScore = Infinity;

// This do...while loop starts a new round whenever the player chooses to play again.
do {
    console.log("\n=== NUMBER GUESSING GAME ===");
    console.log("I am thinking of a number from 1 to 100. You have 7 attempts.");

    // Pick one secret number at the start of each round.
    const secretNumber = Math.floor(Math.random() * 100) + 1;

    if (DEBUG) {
        console.log("Secret Number:", secretNumber);
    }

    let attempts = 0;
    let guessHistory = "";
    let won = false;
    let cancelled = false;

    // Continue asking until the player wins, cancels, or uses all valid attempts.
    while (attempts < MAX_ATTEMPTS && !won) {
        const input = prompt("Enter a whole number from 1 to 100:");

        // Cancel exits the current round without counting a loss.
        if (input === null) {
            console.log("Round cancelled.");
            console.log("The number was " + secretNumber);
            cancelled = true;
            break;
        }

        const trimmedInput = input.trim();
        const guess = Number(trimmedInput);

        // Invalid guesses show an alert and do not use an attempt.
        if (
            trimmedInput === "" ||
            !Number.isInteger(guess) ||
            guess < MIN_NUMBER ||
            guess > MAX_NUMBER
        ) {
            alert("Invalid input. Enter a whole number from 1 to 100.");
            continue;
        }

        attempts++;

        if (guessHistory !== "") {
            guessHistory += ", ";
        }
        guessHistory += guess;

        const difference = Math.abs(secretNumber - guess);

        if (guess < secretNumber) {
            console.log("Attempt " + attempts + ": " + guess + " -> Too low");
        } else if (guess > secretNumber) {
            console.log("Attempt " + attempts + ": " + guess + " -> Too high");
        } else {
            console.log("Attempt " + attempts + ": " + guess + " -> Correct!");
            won = true;
        }

        if (!won && difference <= 10) {
            console.log("(Close!)");
        }

        if (!won && difference <= 3) {
            console.log("(Very close!)");
        }
    }

    if (won) {
        console.log("You won in " + attempts + " attempts! Guesses: " + guessHistory);
        wins++;

        if (attempts < bestScore) {
            bestScore = attempts;
        }
    } else if (!cancelled) {
        console.log("Out of attempts. The number was " + secretNumber);
        console.log("Guesses: " + guessHistory);
        losses++;
    }

    console.log(
        "Best score so far: " +
        (bestScore === Infinity ? "No wins yet" : bestScore + " attempts")
    );

} while (confirm("Play again?"));

console.log("--- Final summary: " + wins + " wins, " + losses + " losses ---");
console.log(
    "Best score: " +
    (bestScore === Infinity ? "No wins yet" : bestScore + " attempts")
);

/*
TEST RESULTS:
1. Win on first guess: enter the secret number shown when DEBUG is true; result is a win in 1 attempt.
2. Lose: enter 7 valid wrong guesses; the game reveals the secret number.
3. Invalid inputs abc, empty, 0, 101 and 5.5 show an alert and do not reduce attempts.
4. Cancel during a guess ends the round and reveals the secret without counting a loss.
5. Choose Play again for multiple rounds; a new secret is picked and totals/best score are updated.
6. Guesses 1 and 100 are accepted as valid boundary values.
*/
