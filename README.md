# Colour Clash Tic-Tac-Toe

**Course:** SCSJ 3353 – Artificial Intelligence  
**Activity:** Class Activity 4.2 – Minimax / Alpha-Beta Pruning  
**Project:** Colour Clash Tic-Tac-Toe

## 1. Game Overview

Colour Clash Tic-Tac-Toe is an enhanced version of the traditional Tic-Tac-Toe game.

The game introduces an additional colour-matching victory condition. Players must think strategically because they can win by matching either their shapes or the colours of the pieces on the board.

The game is implemented using HTML, CSS and JavaScript, with an AI opponent powered by the Alpha-Beta Pruning algorithm.

## 2. Game Rules

### Players

- Player 1 uses the shape O.
- Player 2 uses the shape X.
- Each player can choose either Red or Blue for every move.

### Gameplay

1. Players take turns placing their shapes on a 3 × 3 board.
2. Each player selects Red or Blue before placing their shape.
3. A piece must be placed in an empty cell.
4. Players cannot overwrite an occupied cell.

### Winning Conditions

There are two ways to win:

**Condition 1: Matching Shapes**

A player wins when three of their own shapes form a horizontal, vertical or diagonal line.

For example, three O shapes in a row result in a Player 1 victory.

**Condition 2: Matching Colours**

A player wins when three pieces of the same colour form a horizontal, vertical or diagonal line.

The player who places the final piece that completes the matching-colour line wins, regardless of the shapes in that line.

For example:
- Player 1 places Blue O.
- Player 2 places Blue X.
- Player 1 places Blue O.

Player 1 wins because their move completes a line of three Blue pieces.

### Draw Condition

If all nine cells are occupied and neither player has completed a winning line, the game ends in a draw.

## 3. AI Algorithm

The project uses **Alpha-Beta Pruning**, an optimization of the Minimax search algorithm.

### How it works

- The AI searches possible future moves.
- The maximizing player attempts to obtain the highest evaluation score.
- The minimizing player attempts to reduce the maximizing player's score.
- Alpha represents the best value found so far for MAX.
- Beta represents the best value found so far for MIN.
- When α ≥ β, unnecessary branches are pruned.

### Evaluation Function

The terminal-state evaluation is:

| Outcome | Score |
|---|---:|
| AI wins | +1 |
| AI loses | -1 |
| Draw | 0 |

The AI searches until it reaches a terminal game state.

### Search Performance

For the Task 2 example position, the search comparison produced:

| Measurement | Minimax | Alpha-Beta |
|---|---:|---:|
| Evaluation score | +1 | +1 |
| Best move | Cell 1, Blue | Cell 1, Blue |
| Visited nodes | 30 | 16 |

Alpha-Beta Pruning reduced the number of visited nodes by approximately 46.67% in this example while maintaining the same result.

## 4. Project Files

The project contains the following files:

| Filename | Description |
|---|---|
| `index.html` | Main game interface |
| `style.css` | Game styling and responsive layout |
| `app.js` | GUI interaction and AI gameplay |
| `engine.js` | Game rules, legal moves, terminal detection and Alpha-Beta search |
| `engine.test.js` | Automated testing and search comparison |
| `README.md` | Project documentation |

## 5. How to Run the Game Offline

No installation or external libraries are required to play the game.

1. Download the project ZIP file.
2. Extract the ZIP into a folder.
3. Open the extracted folder.
4. Double-click `index.html`.
5. The game will open in your web browser.

Make sure all project files remain in the same folder.

## 6. How to Run Automated Tests

Node.js is required to run the automated JavaScript tests.

Open a terminal in the project folder and execute:

```bash
node engine.test.js
```

The test program checks the search results produced by Minimax and Alpha-Beta Pruning using the same board position.

It verifies that both algorithms return the same optimal move and evaluation score, and compares the number of visited nodes.

## 7. GitHub Repository

**Public Repository URL:**

https://github.com/clis013/tictactoe-colour/

## 8. Live GitHub Pages Website

**Live Game URL:**

https://clis013.github.io/tictactoe-colour/

The website is published using GitHub Pages from the `main` branch and the repository root folder.

## 9. Download Source Code

The complete source code can be downloaded from the GitHub repository.

Instructions:

1. Open the public GitHub repository.
2. Click the Code button.
3. Select Download ZIP.
4. Extract the downloaded ZIP.
5. Open `index.html` to play the game offline.

**Direct Source ZIP URL:**

https://github.com/clis013/tictactoe-colour/archive/refs/heads/main.zip

## 10. Testing and Verification

The team will perform the following tests:

- Verify legal moves and colour selection.
- Verify that occupied cells cannot be selected.
- Verify shape-based victory.
- Verify colour-based victory.
- Verify the draw condition.
- Verify the restart functionality.
- Test the interface on a narrow mobile screen.
- Compare Minimax and Alpha-Beta search results.
- Open the published GitHub Pages website.
- Download and test the extracted source ZIP offline.

Actual observed results and pass/fail statuses are recorded in the team's testing table.

## 11. Team Contributions

| Team Member | Assigned Role | Contribution |
|---|---|---|
| Crystal Yap Wen Jing | Rules Designer / Release Lead | Designed and documented the game rules, and release game |
| Sam Wei Leng | Search Engineer | Implemented the game engine and Alpha-Beta Pruning algorithm. |
| Tan Jian Xin | GUI Developer | Developed the HTML, CSS and JavaScript interface. |
| Nicole Lee | Tester | Tested the game and record test results |

*For a three-person team, combine GUI Developer and Tester / Release Lead.*

---

**Project:** Colour Clash Tic-Tac-Toe  
**Course:** SCSJ 3353 – Artificial Intelligence
