function getComputerChoice() {
    // Math.random() picks a number from 0 up to, but never including, 1.
    // Save one roll and split the range into three equal parts.
    const roll = Math.random();

    if (roll < 1 / 3) {
        return "rock";
    }

    if (roll < 2 / 3) {
        return "paper";
    }

    return "scissors";
}

function playGame() {
    // Start both scores at zero. let lets us add points as the game goes on.
    let humanScore = 0;
    let computerScore = 0;

    // The # means we're looking for an element with id="round-result".
    const roundResult = document.querySelector("#round-result");

    function playRound(humanChoice, computerChoice) {
        // Use lowercase so the comparison always uses the same spelling.
        const human = humanChoice.toLowerCase();

        if (human === computerChoice) {
            // textContent changes the text inside the paragraph on the page.
            roundResult.textContent = `Tie! You both chose ${human}.`;
            return; // End the round before adding points.
        }

        // && means both parts of a matchup must be true.
        // || means any one of these three matchups counts as a human win.
        const humanWins =
            (human === "rock" && computerChoice === "scissors") ||
            (human === "paper" && computerChoice === "rock") ||
            (human === "scissors" && computerChoice === "paper");

        if (humanWins) {
            // ++ adds one point to the human's score.
            humanScore++;
            roundResult.textContent = `You win! ${human} beats ${computerChoice}.`;
        } else {
            // The tie already ended above, so the computer wins this round.
            computerScore++;
            roundResult.textContent = `You lose! ${computerChoice} beats ${human}.`;
        }
    }

    // Find every button inside the div with id="choices".
    const buttons = document.querySelectorAll("#choices button");

    for (const button of buttons) {
        // Set up what should happen when this particular button is clicked.
        button.addEventListener("click", () => {
            // dataset.choice reads the data-choice value from the HTML.
            const humanChoice = button.dataset.choice;
            const computerChoice = getComputerChoice();

            // Play exactly one round with these two moves.
            playRound(humanChoice, computerChoice);
        });
    }
}

// Set up the buttons when the page loads.
playGame();