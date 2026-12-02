# Rock Paper Scissors

**Live demo:** [Play Rock Paper Scissors](https://gregwrightbjj.github.io/odin-rock-paper-scissors/)

A browser-based implementation of the classic Rock, Paper, Scissors game built as part of [The Odin Project](https://www.theodinproject.com/) JavaScript Foundations curriculum.

The project begins with the core game logic in JavaScript and displays a simple HTML interface for choosing moves. The current version asks for the player's move through a browser prompt and runs five rounds before announcing the final winner.

## Table of Contents

- [How to Play](#how-to-play)
- [Game Rules](#game-rules)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Example Console Output](#example-console-output)
- [Technologies Used](#technologies-used)
- [Learning Objectives](#learning-objectives)
- [Future Improvements](#future-improvements)
- [Author](#author)

## How to Play

1. Open `index.html` in a web browser.
2. When the page loads, the game automatically starts.
3. Enter `rock`, `paper`, or `scissors` in each browser prompt.
4. Watch the round results and final score in the browser console.
5. The game ends after five rounds.

You do not need to download or install any special software for the basic version. A modern desktop or mobile browser is enough.

> **Tip:** Open the browser developer tools and select the **Console** tab to see the full round-by-round results. In many browsers, it can be opened with `F12` or `Ctrl+Shift+J` on Windows and Linux.

## Game Rules

Rock Paper Scissors is a simultaneous hand game played between the human player and the computer. A win is determined by one of three simple matchups:

| Choice | Beats | Loses to |
| --- | --- | --- |
| Rock | Scissors | Paper |
| Paper | Rock | Scissors |
| Scissors | Paper | Rock |

Additional rules:

- If both players choose the same move, the round is a tie.
- A tie does not change either player's score.
- Each winning round adds one point to the winning player.
- The game consists of five rounds.
- The player with the higher score after all five rounds wins the game.
- If both players finish with the same score, the game is a tie.

## Features

- Generates a random computer move from a uniform range of possible values.
- Uses a browser prompt to collect the player's move.
- Converts user input to lowercase so capitalization does not affect the result.
- Compares the player's move against the computer's move.
- Tracks the human and computer scores separately.
- Prints each round result to the browser console.
- Runs exactly five rounds per game.
- Reports the final score and overall game winner.
- Includes accessible HTML buttons for a move-selection interface.

## Project Structure

```text
odin-rock-paper-scissors/
|-- index.html
|-- script.js
`-- README.md
```

### `index.html`

The HTML file provides the page title, a short set of game instructions, and three buttons for Rock, Paper, and Scissors.

- `lang="en"` identifies the document language.
- The `UTF-8` character set supports standard web text.
- Each choice button has a `data-choice` attribute containing `rock`, `paper`, or `scissors`.
- `<script src="script.js"></script>` loads the JavaScript file.

### `script.js`

The JavaScript file contains all of the game's logic:

- `getComputerChoice()` randomly chooses rock, paper, or scissors.
- `getHumanChoice()` opens a browser prompt for the player's selection.
- `playGame()` initializes both scores and controls the five-round game.
- `playRound(humanChoice, computerChoice)` determines the winner of an individual round.
- `console.log()` writes round information and final results to the browser console.

## Getting Started

### Option 1: Open the file directly

1. Clone the repository:

   ```bash
   git clone https://github.com/Gregwrightbjj/odin-rock-paper-scissors.git
   ```

2. Navigate into the project directory:

   ```bash
   cd odin-rock-paper-scissors
   ```

3. Open `index.html` in a browser.

### Option 2: Use a local development server

Opening a file directly is sufficient for this project. A simple local server is helpful if you want to test it like a web application:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

### Option 3: Use GitHub Pages

If GitHub Pages is enabled for this repository, open:

`https://gregwrightbjj.github.io/odin-rock-paper-scissors/`

## How It Works

### Computer selection

`getComputerChoice()` creates one random number with `Math.random()`. This method returns a value greater than or equal to zero and less than one.

- Values from `0` up to, but not including, `1/3` represent rock.
- Values from `1/3` up to, but not including, `2/3` represent paper.
- Values from `2/3` up to `1` represent scissors.

This divides the available range into three approximately equal sections, giving each move the same probability.

### Human selection

`getHumanChoice()` calls `prompt()`, which opens a browser dialog. The text returned by the prompt is passed into the round logic.

The player's text is normalized with `toLowerCase()`, so `ROCK`, `Rock`, and `rock` are all interpreted as the same move.

### Round comparison

`playRound()` first checks for a tie:

```javascript
if (human === computerChoice) {
    console.log(`Tie! You both chose ${human}.`);
    return;
}
```

It then evaluates the three winning combinations for the human:

```javascript
const humanWins =
    (human === "rock" && computerChoice === "scissors") ||
    (human === "paper" && computerChoice === "rock") ||
    (human === "scissors" && computerChoice === "paper");
```

- `&&` requires every condition in a matchup to be true.
- `||` allows the round to count as a human win if any one of the three matchups is true.
- `++` increases a score by one.

Because ties are handled before this check and the player is limited to a valid move in the intended game flow, any non-tied round that is not a human win becomes a computer win.

### Round loop

The game starts both scores at zero. `playGame()` then loops through round numbers one through five:

```javascript
for (let round = 1; round <= roundsPerGame; round++) {
    // Get choices and play one round.
}
```

After the loop ends, the final human and computer scores are compared:

- Higher human score: the human wins the game.
- Higher computer score: the computer wins the game.
- Equal scores: the game is tied.

## Example Console Output

Actual choices vary because the computer uses `Math.random()`. A possible console session might resemble this:

```text
Round 1
You win! rock beats scissors.
Round 2
You lose! paper beats rock.
Round 3
Tie! You both chose scissors.
Round 4
You win! scissors beats paper.
Round 5
You lose! rock beats scissors.
Final score — You: 2, Computer: 2
The game is a tie!
```

## Technologies Used

- **HTML5** - Page structure and move buttons
- **CSS3** - Reserved for future visual styling
- **JavaScript** - Random choice generation, player input, scoring, and game flow
- **Browser Developer Tools** - Viewing console output
- **Git and GitHub** - Version control and project hosting

## Learning Objectives

This project practices important JavaScript Foundations concepts:

- Declaring functions and calling them
- Returning values from functions
- Using parameters and arguments
- Working with variables and different score data
- Producing random values with `Math.random()`
- Making decisions with `if`, `else if`, and `else`
- Combining conditions with `&&` and `||`
- Creating loops with `for`
- Updating values with `++`
- Using template literals
- Normalizing strings with `toLowerCase()`
- Using nested functions and variable scope
- Interacting with the browser through `prompt()` and `console.log()`
- Connecting a JavaScript file to an HTML document

## Current Status and Limitations

The JavaScript game logic is currently the primary playable interface. The HTML page includes choice buttons, but the buttons are not yet connected to JavaScript event handlers. The game therefore starts through `playGame()` and uses prompts rather than the button elements.

Other possible areas for improvement include:

- Giving invalid or cancelled prompt responses clear feedback.
- Letting the match end as soon as a player reaches five points instead of always playing all five rounds.
- Preventing a game from continuing after the browser prompt is cancelled.
- Displaying all round information on the page instead of only in the console.
- Adding a replay or reset control.
- Adding responsive styling and animations.

## Future Improvements

Possible enhancements include:

- **Full button-based gameplay:** Add click event listeners to the Rock, Paper, and Scissors buttons.
- **Live DOM updates:** Show both scores, the selected moves, and round messages on the page.
- **First-to-five match rules:** End the match immediately when a player reaches five wins.
- **Input validation:** Check for typos and unexpected prompt values.
- **Game reset:** Clear scores and begin a new match without refreshing the page.
- **Visual design:** Add custom colors, typography, icons, and responsive layouts.
- **Results history:** Store and display the outcome of every completed round.
- **Accessible feedback:** Add ARIA live regions and keyboard-friendly controls.
- **Tests:** Separate the game logic from browser prompts and add automated unit tests.
- **Score persistence:** Save match records with `localStorage`.

## Author

Created by [Greg Wright](https://github.com/Gregwrightbjj) as part of The Odin Project learning journey.
