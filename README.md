# Project 03 · Rock Paper Scissors

A first-to-five browser game built for The Odin Project’s Foundations course. The original version ran through prompts and the Console. I reused its round rules when I added buttons, scores, and on-page results. [Odin’s UI assignment](https://www.theodinproject.com/lessons/foundations-revisiting-rock-paper-scissors)

**Live demo** [Play Rock Paper Scissors](https://gregwrightbjj.github.io/odin-rock-paper-scissors/)

## Visual walkthrough

![Rock Paper Scissors with the move buttons, round message, and score](docs/screenshots/rock-paper-scissors-browser.png)

**How to read it.** The buttons choose your move. The message and score below them show what happened.

Pick a move, watch the score, and play until either side reaches five. [Open the project walkthrough](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-rock-paper-scissors.md)

## Quick navigation

- [How to play](#how-to-play)
- [Follow one round](#follow-one-round)
- [Run it locally](#run-it-locally)
- [Project files](#project-files)

## How to play

1. Choose **Rock**, **Paper**, or **Scissors**. The computer picks its own move for that round.
2. Read the round result and scores under the buttons. A tie leaves both scores as they were.
3. Keep choosing moves until one side reaches five points. At that point the buttons are disabled. Refresh to start again.

| Move | Beats | Loses to |
| --- | --- | --- |
| Rock | Scissors | Paper |
| Paper | Rock | Scissors |
| Scissors | Paper | Rock |

## Follow one round

Suppose you click **Rock** and the computer chooses **Scissors**. The click listener reads `data-choice="rock"` from the button and hands both choices to `playRound`. The winning matchup adds one to your score. If this is the first point, the page should show **You: 1 | Computer: 0** and explain that rock beats scissors.

```text
Click Rock → read the button’s choice → generate the computer’s move
           → compare both moves → update scores and text → check for five
```

`Math.random()` gives the computer a number from 0 up to 1, with 1 excluded. The code splits that range into thirds for rock, paper, and scissors. Each third gives its move the same chance.

**What you just did.** You checked that one click plays one round. The computer picks its move, JavaScript compares it with yours, and the page shows the result. If the moves match, neither score increases.

## Run it locally

Open `index.html` in a browser. From the project folder in WSL, you can run the following command.

```bash
# Open index.html in Windows. Expect three move buttons and both scores at 0.
# wslpath translates the Ubuntu file path so Explorer can open it.
explorer.exe "$(wslpath -w "$PWD/index.html")"
```

**What these commands do.** WSL translates the HTML file’s path. Windows opens the file in the associated browser.

Click any move and check that the message changes. When either score reaches five, try clicking another move. The buttons should stay disabled until you refresh.

**Follow one example.** Say you pick Rock and the computer picks Rock. JavaScript compares the two moves before it awards a point. Since they match, the round ends as a tie. One click happened and the round message changed, but each score stays where it was. The score is counting wins.

## If you get stuck

| What you see | What it means | What to check first |
| --- | --- | --- |
| Clicking **Rock** doesn't show a round result. | The page may not be handing the button choice to JavaScript. | Check the first Console error and confirm the Rock button has `data-choice="rock"`. |
| The score stops changing once someone reaches five. | The match has ended and the finished-game rule blocks another round. | Look for the winner message and disabled move buttons. Refresh the page to start again. |

**How to read it.** Click one move and read the round message before checking the score. A tie leaves both scores where they were.

## Project files

| File | What it does |
| --- | --- |
| `index.html` | Provides the move buttons, round message, score, and final result. |
| `script.js` | Picks the computer’s move, compares both moves, and updates the page. |

A possible next step is a **Play again** button that resets both scores and enables the moves without needing a page refresh.

## Author

Created by [Greg Wright](https://github.com/Gregwrightbjj) as part of The Odin Project learning journey.

## What you just did

You turned the round rules into a game someone can play with buttons. A click supplies the player’s move, JavaScript chooses the computer’s move, and the page updates the score. A tie leaves both scores alone, and reaching five points ends the match.
