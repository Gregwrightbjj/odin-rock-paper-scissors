function getComputerChoice() {
    // Math.random() picks a number from 0 up to, but never including, 1.
    // Split that range into three equal parts, one for each move.
    const roll = Math.random();

    if (roll < 1 / 3) {
        return "rock";
    }

    // If we got here, the roll was at least 1 / 3.
    if (roll < 2 / 3) {
        return "paper";
    }

    // The final third of the range is scissors.
    return "scissors";
}

function playGame() {
    const pointsToWin = 5;
    let humanScore = 0;
    let computerScore = 0;

    // Find the buttons and the three paragraphs the game updates.
    // A selector starting with # looks for an element with that ID.
    const buttons = document.querySelectorAll("#choices button");
    const roundResult = document.querySelector("#round-result");
    const scoreDisplay = document.querySelector("#score");
    const gameResult = document.querySelector("#game-result");

    function playRound(humanChoice, computerChoice) {
        // textContent changes the text the player sees on the page.
        // A tie ends this round before either score changes.
        if (humanChoice === computerChoice) {
            roundResult.textContent = `Tie! You both chose ${humanChoice}.`;
            return;
        }

        // && checks both moves in a matchup.
        // || means any one of these three matchups counts as a human win.
        const humanWins =
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper");

        if (humanWins) {
            // ++ adds one point to the current score.
            humanScore++;
            roundResult.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
        } else {
            computerScore++;
            roundResult.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
        }

        // Show the new totals after awarding the point.
        scoreDisplay.textContent = `You: ${humanScore} | Computer: ${computerScore}`;

        // As soon as either player reaches five, show who won the game.
        if (humanScore === pointsToWin || computerScore === pointsToWin) {
            if (humanScore === pointsToWin) {
                gameResult.textContent = "You win the game!";
            } else {
                gameResult.textContent = "The computer wins the game!";
            }

            // Disable the move buttons so the final score stays put.
            for (const button of buttons) {
                button.disabled = true;
            }
        }
    }

    // Set up a listener for each button. The round runs when the player clicks.
    for (const button of buttons) {
        button.addEventListener("click", () => {
            // dataset.choice reads the button's data-choice value from the HTML.
            const humanChoice = button.dataset.choice;
            const computerChoice = getComputerChoice();

            playRound(humanChoice, computerChoice);
        });
    }
}

// Set up the game when the page loads.
playGame();