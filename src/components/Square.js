import React from 'react';

function Square({ value, onClick, isValidNextMove }) {
  
  let className = "square";

  if (value === 'X') {
    className += " square-x";
  } 
  else if (value === 'O') {
    className += " square-o";
  }

  if (!value && isValidNextMove) {
    className += " square-valid";
  }

  return (
    <button 
      className={className} 
      onClick={onClick}
      disabled={value !== null}
    >
      {value}
    </button>
  );
}

export default Square;