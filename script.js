// Start both players at zero. let allows the scores to change.
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    // Math is built into JavaScript. random() is one of its methods.
    // It picks a number from 0 up to, but never including, 1.
    // Save that number in roll so both checks use the same random pick.
    const roll = Math.random();

    // 1 / 3 is about 0.333. A roll like 0.12 lands in the first third.
    // return sends back "rock" and ends the function immediately.
    if (roll < 1 / 3) {
        return "rock";
    }

    // Reaching this line means the roll was at least 1 / 3.
    // 2 / 3 is about 0.667. A roll like 0.48 lands in the middle third.
    if (roll < 2 / 3) {
        return "paper";
    }

    // Reaching this line means the roll was at least 2 / 3.
    // A roll like 0.87 lands in the final third.
    return "scissors";
}

// Temporary check: call the function and print the move it returns.
//console.log(getComputerChoice());


function getHumanChoice() {
    // prompt() opens a browser popup. It gives us back the text the player enters.
    // return hands that text back to the code that called this function.
    return prompt("Choose rock, paper, or scissors:");
}

// Temporary check: ask for a move and print the exact reply.
//console.log(getHumanChoice());


function playRound(humanChoice, computerChoice) {
    // Change the player's text to lowercase so ROCK and rock match.
    const human = humanChoice.toLowerCase();

    // If both moves match, return early to end the round without scoring.
    if (human === computerChoice) {
        console.log(`Tie! You both chose ${human}.`);
        return;
    }

    // && means both checks in a pair must be true.
    // || means any one of these three pairs counts as a player win.
    const humanWins =
        (human === "rock" && computerChoice === "scissors") ||
        (human === "paper" && computerChoice === "rock") ||
        (human === "scissors" && computerChoice === "paper");

    if (humanWins) {
        // ++ adds one point to the current score.
        humanScore++;
        console.log(`You win! ${human} beats ${computerChoice}.`);
    } else {
        // The tie already ended above. If the player didn't win, the computer did.
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${human}.`);
    }
}

// Ask for a move, pick a computer move, and pass both into playRound.
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
playRound(humanSelection, computerSelection);