const assert = require("node:assert/strict");

const {
    createInitialState,
    getLegalMoves,
    applyMove,
    checkTerminal,
    evaluate,
    alphaBeta
} = require("./engine.js");

// Helper: reproduce our six-move paper example
function createPaperExample() {
    const state = createInitialState();

    const previousMoves = [
        { index: 5, color: "Red"  }, // P1: O at cell 6
        { index: 4, color: "Blue" }, // P2: X at cell 5
        { index: 8, color: "Blue" }, // P1: O at cell 9
        { index: 7, color: "Red"  }, // P2: X at cell 8
        { index: 1, color: "Red"  }, // P1: O at cell 2
        { index: 3, color: "Red"  }  // P2: X at cell 4
    ];

    return previousMoves.reduce(
        (current, move) => applyMove(current, move),
        state
    );
}

// Test 1: Initial state
{
    const state = createInitialState();

    assert.equal(state.board.length, 9);
    assert.equal(state.currentPlayer, "O");
    assert.equal(getLegalMoves(state).length, 18);

    console.log("PASS: Initial state");
}

// Test 2: Legal move generation
{
    const state = createInitialState();

    const moves = getLegalMoves(state);

    assert.equal(moves.length, 18);
    assert.deepEqual(moves[0], {
        index: 0,
        color: "Red"
    });
    assert.deepEqual(moves[1], {
        index: 0,
        color: "Blue"
    });

    console.log("PASS: Legal move generation");
}

// Test 3: State transition
{
    const state = createInitialState();

    const next = applyMove(state, {
        index: 0,
        color: "Blue"
    });

    assert.deepEqual(next.board[0], {
        shape: "O",
        color: "Blue"
    });

    assert.equal(next.currentPlayer, "X");
    assert.equal(state.board[0], null);

    console.log("PASS: State transition");
}

// Test 4: Illegal move rejection
{
    const state = createInitialState();

    const next = applyMove(state, {
        index: 0,
        color: "Red"
    });

    assert.throws(
        () => applyMove(next, {
            index: 0,
            color: "Blue"
        }),
        /occupied/
    );

    assert.throws(
        () => applyMove(state, {
            index: 9,
            color: "Red"
        }),
        /Invalid board position/
    );

    assert.throws(
        () => applyMove(state, {
            index: 0,
            color: "Green"
        }),
        /Invalid colour/
    );

    console.log("PASS: Illegal move rejection");
}

// Test 5: Shape victory
{
    const state = createInitialState();

    const moves = [
        { index: 0, color: "Red" },
        { index: 3, color: "Blue" },
        { index: 1, color: "Blue" },
        { index: 4, color: "Red" },
        { index: 2, color: "Red" }
    ];

    const finalState = moves.reduce(
        (current, move) => applyMove(current, move),
        state
    );

    const result = checkTerminal(finalState);

    assert.equal(result.over, true);
    assert.equal(result.winner, "O");
    assert.equal(result.reason, "shape");

    console.log("PASS: Shape victory");
}

// Test 6: Colour victory
{
    const state = createInitialState();

    const moves = [
        { index: 0, color: "Blue" },
        { index: 1, color: "Blue" },
        { index: 2, color: "Blue" }
    ];

    const finalState = moves.reduce(
        (current, move) => applyMove(current, move),
        state
    );

    const result = checkTerminal(finalState);

    assert.equal(result.over, true);
    assert.equal(result.winner, "O");
    assert.equal(result.reason, "color");

    console.log("PASS: Colour victory");
}

// Test 7: Draw detection (corrected)
{
    const board = [
        { shape: "O", color: "Red"  },
        { shape: "O", color: "Red"  },
        { shape: "X", color: "Blue" },
        { shape: "X", color: "Blue" },
        { shape: "O", color: "Red"  },
        { shape: "O", color: "Red"  },
        { shape: "O", color: "Red"  },
        { shape: "X", color: "Blue" },
        { shape: "X", color: "Blue" }
    ];

    const state = {
        board,
        currentPlayer: "X"
    };

    const result = checkTerminal(state);

    assert.equal(result.over, true);
    assert.equal(result.winner, null);
    assert.equal(result.reason, "draw");

    console.log("PASS: Draw detection");
}

// Test 8: Search the Task 2 paper example
{
    const state = createPaperExample();

    assert.equal(state.currentPlayer, "O");
    assert.equal(checkTerminal(state).over, false);

    const result = alphaBeta(state, "O");

    assert.deepEqual(result.bestMove, {
        index: 0,
        color: "Blue"
    });

    assert.equal(result.score, 1);
    assert.ok(result.visitedNodes > 0);

    console.log("PASS: Alpha-Beta paper example");
    console.log("Best move:", result.bestMove);
    console.log("Score:", result.score);
    console.log("Visited nodes:", result.visitedNodes);
    console.log("Pruned branches:", result.prunedBranches);
}

// Test 9: Compare Alpha-Beta against plain Minimax
{
    const state = createPaperExample();

    let minimaxNodes = 0;

    function plainMinimax(currentState, aiPlayer) {
        minimaxNodes++;

        if (checkTerminal(currentState).over) {
            return evaluate(currentState, aiPlayer);
        }

        const moves = getLegalMoves(currentState);
        const maximizing =
            currentState.currentPlayer === aiPlayer;

        const scores = moves.map(move =>
            plainMinimax(applyMove(currentState, move), aiPlayer)
        );

        return maximizing
            ? Math.max(...scores)
            : Math.min(...scores);
    }

    const aiResult = alphaBeta(state, "O");
    const minimaxScore = plainMinimax(state, "O");

    assert.equal(aiResult.score, minimaxScore);
    assert.ok(aiResult.visitedNodes <= minimaxNodes);

    console.log("PASS: Minimax comparison");
    console.log("Alpha-Beta score:", aiResult.score);
    console.log("Plain Minimax score:", minimaxScore);
    console.log("Alpha-Beta nodes:", aiResult.visitedNodes);
    console.log("Minimax nodes:", minimaxNodes);
}

console.log("\nAll tests completed successfully.");