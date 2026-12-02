function getComputerChoice() {
    // Math is JavaScript's built-in collection of math tools.
    // Math.random() returns a number from 0 up to, but never including, 1.
    // Save it in roll so both checks use the same random number.
    const roll = Math.random();

    // The first third of the range is rock. For example, 0.12 lands here.
    // return sends the choice back and immediately ends this function call.
    if (roll < 1 / 3) {
        return "rock";
    }

    // If we reach this check, the roll is already at least 1 / 3.
    // A number like 0.48 falls in the middle third, so we return paper.
    if (roll < 2 / 3) {
        return "paper";
    }

    // Only the final third is left. A number like 0.87 returns scissors.
    return "scissors";
}

function getHumanChoice() {
    // prompt() opens a browser popup and gives back the text the player enters.
    // return passes that reply back to the part of the game that asked for it.
    return prompt("Choose rock, paper, or scissors:");
}

function playGame() {
    // These scores are created inside playGame.
    // Every time we call playGame(), both players start at zero.
    let humanScore = 0;
    let computerScore = 0;

    // The parameters are names for the two moves passed in each round.
    // Because playRound is inside playGame, it can update the scores above.
    function playRound(humanChoice, computerChoice) {
        // The computer's choices are already lowercase.
        // Convert the player's text so ROCK, Rock, and rock all match.
        const human = humanChoice.toLowerCase();

        // === checks whether the moves match exactly.
        // A tie awards no points. This return ends only playRound,
        // so the rest of the game can continue.
        if (human === computerChoice) {
            console.log(`Tie! You both chose ${human}.`);
            return;
        }

        // && means both halves of a matchup must be true.
        // || means any one of the three matchups is enough to win.
        // The result of these checks is saved as true or false in humanWins.
        const humanWins =
            (human === "rock" && computerChoice === "scissors") ||
            (human === "paper" && computerChoice === "rock") ||
            (human === "scissors" && computerChoice === "paper");

        if (humanWins) {
            // ++ adds one point. ${...} inserts a value into the message.
            humanScore++;
            console.log(`You win! ${human} beats ${computerChoice}.`);
        } else {
            // We already handled ties. With two valid moves, the computer
            // wins whenever the player doesn't.
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${human}.`);
        }
    }

    // Give the number a name so the loop tells readers what the limit means.
    const roundsPerGame = 5;

    // Start at round 1. The <= includes the final round.
    // After each round, round++ adds 1 before the loop checks the limit again.
    for (let round = 1; round <= roundsPerGame; round++) {
        console.log(`Round ${round}`);

        // Call both functions inside the loop to get fresh moves each time.
        // A value saved outside the loop would be reused every round.
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        // Give the two moves to playRound so it can score this round.
        playRound(humanSelection, computerSelection);
    }

    // This code runs once, after the loop has finished all five rounds.
    console.log(`Final score — You: ${humanScore}, Computer: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log("You win the game!");
    } else if (computerScore > humanScore) {
        console.log("The computer wins the game!");
    } else {
        // If neither score is greater, the two scores are equal.
        console.log("The game is a tie!");
    }
}

// The function above defines the game. This line actually starts it.
playGame();