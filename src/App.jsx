import { useState } from "react";
import "./App.css";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return { player: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (winner || board[index]) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    const winInfo = calculateWinner(newBoard);

    if (winInfo) {
      setWinner(winInfo.player);
      setWinningLine(winInfo.line);
    } else if (newBoard.every((cell) => cell !== null)) {
      setWinner("Draw");
    }

    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine(null);
  };

  const isWinningCell = (index) =>
    winningLine && winningLine.includes(index) && winner && winner !== "Draw";

  const getStatusMessage = () => {
    if (winner === "Draw") return "It's a draw!";
    if (winner) return `Winner: ${winner}`;
    return `Next player: ${isXNext ? "X" : "O"}`;
  };

  return (
    <>
      <div className="game-container">
        <header className="header">
          <h1 className="title">Tic-Tac-Toe</h1>
          <p className="status">{getStatusMessage()}</p>
        </header>

        <div className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              disabled={!!cell || !!winner}
              className={`
                cell
                ${cell ? "filled" : ""}
                ${cell === "X" ? "x" : cell === "O" ? "o" : ""}
                ${isWinningCell(index) ? "winning" : ""}
              `}
            >
              {cell}
            </button>
          ))}
        </div>

        <button className="reset-btn" onClick={resetGame}>
          New Game
        </button>

        <footer className="footer">Built with React • Plain CSS Version</footer>
      </div>
    </>
  );
}
