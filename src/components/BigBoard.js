import React from 'react';
import SmallBoard from './SmallBoard';

function BigBoard({ boards, metaBoard, nextValidBoardIdx, onSquareClick }) {

  const renderSmallBoard = (i) => {

    const isActive = (!metaBoard[i]) && (nextValidBoardIdx === null || nextValidBoardIdx === i);

    return (
      <SmallBoard
        key={i}
        boardIdx={i}
        squares={boards[i]}
        onClick={onSquareClick}
        isActive={isActive}
        winner={metaBoard[i]}
      />
    );
  };

  return (
    <div className="big-board">
      <div className="board-row">
        {renderSmallBoard(0)}
        {renderSmallBoard(1)}
        {renderSmallBoard(2)}
      </div>
      <div className="board-row">
        {renderSmallBoard(3)}
        {renderSmallBoard(4)}
        {renderSmallBoard(5)}
      </div>
      <div className="board-row">
        {renderSmallBoard(6)}
        {renderSmallBoard(7)}
        {renderSmallBoard(8)}
      </div>
    </div>
  );
}

export default BigBoard;