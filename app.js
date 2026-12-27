(() => {
  "use strict";
  const Engine = window.ColourClashEngine;
  let state = Engine.createInitialState();
  let selectedColor = "Red";
  let gameOver = false;
  let winningLine = [];

  const cells = [...document.querySelectorAll(".cell")];
  const message = document.getElementById("message");
  const turnHeading = document.getElementById("turnHeading");
  const turnPill = document.getElementById("turnPill");
  const aiScore = document.getElementById("aiScore");
  const nodesVisited = document.getElementById("nodesVisited");
  const branchesPruned = document.getElementById("branchesPruned");
  const searchExplanation = document.getElementById("searchExplanation");
  const colorButtons = [...document.querySelectorAll(".colour-choice")];

  function setMessage(text, kind = "") {
    message.textContent = text;
    message.className = "message" + (kind ? " " + kind : "");
  }

  function render() {
    const terminal = Engine.checkTerminal(state);
    gameOver = terminal.over;

    cells.forEach((button, index) => {
      const piece = state.board[index];
      button.replaceChildren();
      button.classList.toggle("winning", winningLine.includes(index));
      button.disabled = gameOver || state.currentPlayer !== "O" || piece !== null;

      if (piece) {
        const mark = document.createElement("span");
        mark.className = "piece " + (piece.color === "Red" ? "red-text" : "blue-text");
        mark.textContent = piece.shape;
        const color = document.createElement("small");
        color.textContent = piece.color;
        button.append(mark, color);
        button.setAttribute("aria-label", `Cell ${index + 1}, ${piece.color} ${piece.shape}`);
      } else {
        button.textContent = String(index + 1);
        button.setAttribute("aria-label", `Cell ${index + 1}, empty`);
      }
    });

    if (!gameOver && state.currentPlayer === "O") {
      turnHeading.textContent = "Your turn · O";
      turnPill.textContent = "You · O";
      turnPill.className = "pill human-pill";
    } else if (!gameOver) {
      turnHeading.textContent = "Computer's turn · X";
      turnPill.textContent = "Computer · X";
      turnPill.className = "pill";
    } else {
      turnHeading.textContent = "Game finished";
      turnPill.textContent = "Game over";
    }

    colorButtons.forEach(button => {
      const active = button.dataset.color === selectedColor;
      button.classList.toggle("selected", active);
      button.setAttribute("aria-pressed", String(active));
      button.disabled = gameOver || state.currentPlayer !== "O";
    });
  }

  function showTerminal(result) {
    if (result.winner === "O") {
      setMessage(`You win! ${result.reason === "shape" ? "Three O shapes" : "Three matching colours"} completed the line.`, "win");
    } else if (result.winner === "X") {
      setMessage(`Computer wins! ${result.reason === "shape" ? "Three X shapes" : "Three matching colours"} completed the line.`, "loss");
    } else {
      setMessage("It's a draw. The board is full and no winning line was completed.", "draw");
    }
    render();
  }

  function handleHumanMove(index) {
    if (gameOver || state.currentPlayer !== "O" || state.board[index] !== null) return;
    try {
      state = Engine.applyMove(state, { index, color: selectedColor });
    } catch (error) {
      setMessage(error.message);
      return;
    }

    winningLine = findWinningLine(state);
    const result = Engine.checkTerminal(state);
    if (result.over) {
      showTerminal(result);
      return;
    }

    render();
    setMessage("Computer is thinking…");
    window.setTimeout(makeComputerMove, 180);
  }

  function findWinningLine(position) {
    for (const line of Engine.WINNING_LINES) {
      const entries = line.map(i => position.board[i]);
      if (entries.every(Boolean)) {
        const sameShape = entries.every(x => x.shape === entries[0].shape);
        const sameColor = entries.every(x => x.color === entries[0].color);
        if (sameShape || sameColor) return line;
      }
    }
    return [];
  }

  function makeComputerMove() {
    if (gameOver || state.currentPlayer !== "X") return;
    const result = Engine.alphaBeta(state, "X");
    aiScore.textContent = result.score > 0 ? "+1 (win)" : result.score < 0 ? "−1 (loss)" : "0 (draw)";
    nodesVisited.textContent = result.visitedNodes.toLocaleString();
    branchesPruned.textContent = result.prunedBranches.toLocaleString();
    searchExplanation.textContent =
      `Alpha-Beta searched ${result.visitedNodes} states and skipped ${result.prunedBranches} sibling move(s).`;

    if (!result.bestMove) return;
    state = Engine.applyMove(state, result.bestMove);
    winningLine = findWinningLine(state);
    render();

    const terminal = Engine.checkTerminal(state);
    if (terminal.over) {
      showTerminal(terminal);
    } else {
      setMessage(`Computer placed X (${result.bestMove.color}) in cell ${result.bestMove.index + 1}. Your turn.`);
    }
  }

  function restart() {
    state = Engine.createInitialState();
    selectedColor = "Red";
    gameOver = false;
    winningLine = [];
    aiScore.textContent = "—";
    nodesVisited.textContent = "—";
    branchesPruned.textContent = "—";
    searchExplanation.textContent = "Search statistics appear after the computer moves.";
    setMessage("Choose Red or Blue, then select an empty square.");
    render();
    cells[0].focus();
  }

  cells.forEach(button => {
    button.addEventListener("click", () => handleHumanMove(Number(button.dataset.index)));
  });
  colorButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectedColor = button.dataset.color;
      render();
      setMessage(`${selectedColor} selected. Choose an empty square.`);
    });
  });
  document.getElementById("restart").addEventListener("click", restart);
  document.getElementById("restartTop").addEventListener("click", restart);

  render();
})();
