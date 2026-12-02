function getComputerChoice() {
    // Math is JavaScript's built-in collection of math tools.
    // Math.random() gives us a number from 0 up to, but never including, 1.
    // Save it in roll so every check uses the same random pick.
    const roll = Math.random();

    // The first third of the range is rock. Returning ends the function.
    if (roll < 1 / 3) {
        return "rock";
    }

    // If we got here, the roll was at least 1 / 3. Check the middle third.
    if (roll < 2 / 3) {
        return "paper";
    }

    // Any roll that reaches this line is in the final third.
    return "scissors";
}

function getHumanChoice() {
    // Open a browser popup and return the text the player enters.
    return prompt("Choose rock, paper, or scissors:");
}

function playGame() {
    // These live inside playGame, so each new game starts at zero.
    // Use let because each score can change.
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        // Make ROCK, Rock, and rock all count as the same move.
        const human = humanChoice.toLowerCase();

        // When both moves match, stop this round before awarding a point.
        if (human === computerChoice) {
            console.log(`Tie! You both chose ${human}.`);
            return;
        }

        // && means both checks in a pair must be true.
        // || means any one of these three pairs counts as a human win.
        const humanWins =
            (human === "rock" && computerChoice === "scissors") ||
            (human === "paper" && computerChoice === "rock") ||
            (human === "scissors" && computerChoice === "paper");

        if (humanWins) {
            // ++ adds one point to the score.
            humanScore++;
            console.log(`You win! ${human} beats ${computerChoice}.`);
        } else {
            // A tie already ended above. With valid moves, this is a computer win.
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${human}.`);
        }
    }

    // Start at round 1, play through round 5, and add 1 after each round.
    for (let round = 1; round <= 5; round++) {
        console.log(`Round ${round}`);

        // Call both choice functions here so every round gets fresh moves.
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    // The loop is finished. Show the total points and compare them.
    console.log(`Final score — You: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("You win the game!");
    } else if (computerScore > humanScore) {
        console.log("The computer wins the game!");
    } else {
        console.log("The game is a tie!");
    }
}

// Defining the functions sets them up. This call actually starts the game.
playGame();