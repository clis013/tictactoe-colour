// Colour Clash Tic-Tac-Toe: rules and Alpha-Beta search engine
(() => {
  const EMPTY = null;
  const COLORS = ["Red", "Blue"];
  const WINNING_LINES = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  function createInitialState() {
    return { board: Array(9).fill(EMPTY), currentPlayer: "O" };
  }

  function checkTerminal(state) {
    for (const line of WINNING_LINES) {
      const cells = line.map(i => state.board[i]);
      if (cells.some(cell => cell === EMPTY)) continue;

      // A line of one shape belongs to that shape's player.
      if (cells.every(cell => cell.shape === cells[0].shape)) {
        return { over: true, winner: cells[0].shape, reason: "shape" };
      }

      // A colour line is won by the player who made the latest move.
      if (cells.every(cell => cell.color === cells[0].color)) {
        const previousPlayer = state.currentPlayer === "O" ? "X" : "O";
        return { over: true, winner: previousPlayer, reason: "color" };
      }
    }

    if (state.board.every(cell => cell !== EMPTY)) {
      return { over: true, winner: null, reason: "draw" };
    }
    return { over: false, winner: null, reason: null };
  }

  function getLegalMoves(state) {
    if (checkTerminal(state).over) return [];
    const moves = [];
    for (let i = 0; i < 9; i++) {
      if (state.board[i] === EMPTY) {
        for (const color of COLORS) moves.push({ index: i, color });
      }
    }
    return moves;
  }

  function applyMove(state, move) {
    if (checkTerminal(state).over) throw new Error("Game has already ended.");
    if (!move || !Number.isInteger(move.index) || move.index < 0 || move.index > 8) {
      throw new Error("Invalid board position.");
    }
    if (state.board[move.index] !== EMPTY) throw new Error("Cell is already occupied.");
    if (!COLORS.includes(move.color)) throw new Error("Invalid colour.");

    const board = state.board.slice();
    board[move.index] = { shape: state.currentPlayer, color: move.color };
    return { board, currentPlayer: state.currentPlayer === "O" ? "X" : "O" };
  }

  function evaluate(state, aiPlayer) {
    const result = checkTerminal(state);
    if (!result.over) throw new Error("Cannot evaluate a non-terminal state.");
    if (result.winner === null) return 0;
    return result.winner === aiPlayer ? 1 : -1;
  }

  function alphaBeta(state, aiPlayer = "X") {
    if (aiPlayer !== "O" && aiPlayer !== "X") throw new Error("AI player must be O or X.");
    if (state.currentPlayer !== aiPlayer) throw new Error("It must be the AI player's turn.");

    let visitedNodes = 0;
    let prunedBranches = 0;

    function search(position, alpha, beta) {
      visitedNodes++;
      if (checkTerminal(position).over) return evaluate(position, aiPlayer);

      const moves = getLegalMoves(position);
      const maximizing = position.currentPlayer === aiPlayer;

      if (maximizing) {
        let best = -Infinity;
        for (let i = 0; i < moves.length; i++) {
          const score = search(applyMove(position, moves[i]), alpha, beta);
          best = Math.max(best, score);
          alpha = Math.max(alpha, best);
          if (alpha >= beta) {
            prunedBranches += moves.length - i - 1;
            break;
          }
        }
        return best;
      } else {
        let best = Infinity;
        for (let i = 0; i < moves.length; i++) {
          const score = search(applyMove(position, moves[i]), alpha, beta);
          best = Math.min(best, score);
          beta = Math.min(beta, best);
          if (alpha >= beta) {
            prunedBranches += moves.length - i - 1;
            break;
          }
        }
        return best;
      }
    }

    let bestMove = null;
    let bestScore = -Infinity;
    let alpha = -Infinity;
    const beta = Infinity;

    // Stable order: cell index ascending, Red before Blue.
    for (const move of getLegalMoves(state)) {
      const score = search(applyMove(state, move), alpha, beta);
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
      alpha = Math.max(alpha, bestScore);
    }

    return { bestMove, score: bestScore, visitedNodes, prunedBranches };
  }

  const api = {
    createInitialState, checkTerminal, getLegalMoves, applyMove, evaluate, alphaBeta,
    WINNING_LINES
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.ColourClashEngine = api;
})();
