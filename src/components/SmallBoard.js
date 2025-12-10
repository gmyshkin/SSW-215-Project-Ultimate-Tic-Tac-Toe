import React from 'react';
import Square from './Square';

function SmallBoard({ squares, onClick, boardIdx, isActive, winner }) {
  
  const renderSquare = (i) => {

    const isValidMove = isActive && squares[i] === null && !winner;

    return (
      <Square
        key={i}
        value={squares[i]}
        onClick={() => onClick(boardIdx, i)}
        isValidNextMove={isValidMove}
      />
    );
  };

  let containerClass = "small-board";
  if (isActive) {
    containerClass += " active-board";
  }
  
  if (winner) {
    containerClass += " completed-board";
  }

  return (
    <div className={containerClass}>
      {}
      {winner && (
        <div className={`winner-overlay ${
          winner === 'X' ? 'winner-x' : 
          winner === 'O' ? 'winner-o' : 
          'winner-draw' 
        }`}>
          {winner === 'D' ? '-' : winner}
        </div>
      )}

      {}
      <div className="board-row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
}

export default SmallBoard;