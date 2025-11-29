import React from 'react';
import '../styles/Square.css';

function Square({ value, onSquareClick }) {
  let squareClass = "square";
  if (value === "X") {
    squareClass += " x-filled";
  } else if (value === "O") {
    squareClass += " o-filled";
  }
  
  return (
    <button className={squareClass} onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default Square;

