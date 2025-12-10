import React, { useState } from 'react';
import BigBoard from './BigBoard';
import './Game.css';

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    // Check if squares[a] exists, isn't a 'Draw', and matches b and c
    if (squares[a] && squares[a] !== 'D' && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

function Game() {
  // 1. State for the 9 small boards (9 arrays of 9 nulls) 
  const [boards, setBoards] = useState(Array(9).fill(Array(9).fill(null)));

  // 2. State for the "Meta" board (tracking which small boards are won)
  const [metaBoard, setMetaBoard] = useState(Array(9).fill(null));

  // 3. Player turn state
  const [xIsNext, setXIsNext] = useState(true);

  // 4. Constraint state: Which board index (0-8) must the player play in next?
  // null means the player is free to play in any active board.
  const [nextValidBoardIdx, setNextValidBoardIdx] = useState(null);

  // 5. Game Over state
  const winner = calculateWinner(metaBoard);
  const isDraw = !winner && !metaBoard.includes(null);

  const handleClick = (boardIdx, squareIdx) => {
    
    // If game is over, ignore clicks
    if (winner || isDraw) return;

    // If there is a specific board constraint, ensure player clicks in it
    if (nextValidBoardIdx !== null && nextValidBoardIdx !== boardIdx) return;

    // If the specific square is already filled, ignore click
    if (boards[boardIdx][squareIdx]) return;

    // If the small board the player is trying to play in is already won/drawn, ignore it
    if (metaBoard[boardIdx]) return;

    const currentPlayer = xIsNext ? 'X' : 'O';

    // Create a deep copy of the boards to avoid mutating state directly
    const newBoards = boards.map((board, i) => {
      if (i === boardIdx) {
        const newSmallBoard = [...board];
        newSmallBoard[squareIdx] = currentPlayer;
        return newSmallBoard;
      }
      return board;
    });

    setBoards(newBoards);
    
    const newMetaBoard = [...metaBoard];
    const smallBoardWinner = calculateWinner(newBoards[boardIdx]);

    if (smallBoardWinner) {
      newMetaBoard[boardIdx] = smallBoardWinner;
    } else if (!newBoards[boardIdx].includes(null)) {
      // If board is full but no winner, mark as Draw ('D')
      newMetaBoard[boardIdx] = 'D';
    }
    setMetaBoard(newMetaBoard);

    // The rule: "Which other small grid the next player will be playing" 
    const nextGridTarget = squareIdx; 

    // Exception: If the target board is already won or full (Draw), 
    // The next player is free to choose any open board.
    if (newMetaBoard[nextGridTarget]) {
      setNextValidBoardIdx(null);
    } else {
      setNextValidBoardIdx(nextGridTarget);
    }

    setXIsNext(!xIsNext);
  };

  const handleRestart = () => {
    setBoards(Array(9).fill(Array(9).fill(null)));
    setMetaBoard(Array(9).fill(null));
    setXIsNext(true);
    setNextValidBoardIdx(null);
  };

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (isDraw) {
    status = "Game Draw!";
  } else {
    status = "Next player: " + (xIsNext ? 'X' : 'O');
  }

  return (
    <div className="game-container">
      <div className="game-info">
        <h1>Ultimate Tic Tac Toe</h1>
        <div className={`status ${
          winner === 'X' ? 'status-win-x' : 
          winner === 'O' ? 'status-win-o' : ''
        }`}>{status}</div>
        <button className="restart-btn" onClick={handleRestart}>
          Restart Game
        </button>
        {nextValidBoardIdx !== null && !winner && (
          <p className="instruction">
            You must play in board #{nextValidBoardIdx + 1}
          </p>
        )}
      </div>

      <div className="game-board-wrapper">
        {}
        <BigBoard 
          boards={boards}
          metaBoard={metaBoard}
          nextValidBoardIdx={nextValidBoardIdx}
          onSquareClick={handleClick}
        />
      </div>
    </div>
  );
}

export default Game;