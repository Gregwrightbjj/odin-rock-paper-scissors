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

    // Find the three buttons that are inside #choices.
    const buttons = document.querySelectorAll("#choices button");

    for (const button of buttons) {
        // Wait for a click, then play one round with that button's move.
        button.addEventListener("click", () => {
            const humanChoice = button.dataset.choice;
            const computerChoice = getComputerChoice();
            playRound(humanChoice, computerChoice);
        });
    }
}

// The function above defines the game. This line actually starts it.
playGame();