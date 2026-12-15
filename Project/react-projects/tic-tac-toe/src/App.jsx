import { useState } from "react";
import "./App.css";

export default function App() {
  // Store all 9 boxes
  const [board, setBoard] = useState(Array(9).fill(null));

  // Track current player
  const [isXturn, setIsXturn] = useState(true);

  // Winning combinations
  const winnigCombination = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  // Find winner
  const calculateWinner = (squares) => {
    for (let pattern of winnigCombination) {
      const [a, b, c] = pattern;

      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return pattern;
      }
    }
    return null;
  };

  const winningPattern = calculateWinner(board);
  const winner = winningPattern ? board[winningPattern[0]] : null;
  const isDraw = !winner && board.every(Boolean);

  // Handle box click
  const handleClick = (index) => {
    if (board[index] || winner || isDraw) {
      return;
    }

    const newBoard = [...board];

    newBoard[index] = isXturn ? "X" : "O";

    setBoard(newBoard);
    setIsXturn(!isXturn);
  };

  const getLineClass = () => {
    if (!winningPattern) return "";

    const patterns = {
      "0,1,2": "line-row-1",
      "3,4,5": "line-row-2",
      "6,7,8": "line-row-3",
      "0,3,6": "line-col-1",
      "1,4,7": "line-col-2",
      "2,5,8": "line-col-3",
      "0,4,8": "line-diagonal-1",
      "2,4,6": "line-diagonal-2",
    };

    return patterns[winningPattern.join(",")];
  };

  getLineClass();

  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setIsXturn(true);
  };

  return (
    <div>
      <h1>Tic Tac Toe</h1>
      <h2>
        {winner ? `Winner: ${winner}` : isDraw ? "Game Draw!" : `Turn: ${isXturn ? "X" : "O"}`}
      </h2>
      <div className="board">
        {board.map((value, index) => (
          <button key={index} className="cell" onClick={() => handleClick(index)}>
            {value}
          </button>
        ))}
        {winner && <div className={`winning-line ${getLineClass()}`}></div>}
      </div>
      <button className="restart" onClick={handleRestart}>
        Restart Game
      </button>
    </div>
  );
}
