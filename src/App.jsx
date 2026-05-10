import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [player, setPlayer] = useState("O")

  const checkWinner = () => {
    const values = [];
    for (let i = 1; i <= 9; i++) {
      values.push(document.getElementById(`cell${i}`).innerHTML);
    }

  if(player === values[0] && player === values[1] && player === values[2]) {
    alert(`Player ${player} wins!`);
  } else if(player === values[3] && player === values[4] && player === values[5]) {
    alert(`Player ${player} wins!`);
  } else if(player === values[6] && player === values[7] && player === values[8]) {
    alert(`Player ${player} wins!`);
  } else if(player === values[0] && player === values[3] && player === values[6]) {
    alert(`Player ${player} wins!`);
  } else if(player === values[1] && player === values[4] && player === values[7]) {
    alert(`Player ${player} wins!`);
  } else if(player === values[2] && player === values[5] && player === values[8]) {
    alert(`Player ${player} wins!`);
  } else if(player === values[0] && player === values[4] && player === values[8]) {
    alert(`Player ${player} wins!`);
  } else if(player === values[2] && player === values[4] && player === values[6]) {
    alert(`Player ${player} wins!`);
  }
}


  const clickHandler = (cell) => {
    const cellElement = document.getElementById(cell);

    cellElement.innerHTML = player;
    checkWinner();
    setPlayer(player === "X" ? "O" : "X");
  }


  return (
    <>
     <h1> Tic-Tac-Toe</h1>
     <div className='container'>
      <img className='background-image' src="tic-tac-toe.png" alt="Tic-Tac-Toe" />
      <div className='game-board'>
        <div className='cell' id="cell1" onClick={() => clickHandler('cell1')}></div>
        <div className='cell' id="cell2" onClick={() => clickHandler('cell2')}></div>
        <div className='cell' id="cell3" onClick={() => clickHandler('cell3')}></div>
        <div className='cell' id="cell4" onClick={() => clickHandler('cell4')}></div>
        <div className='cell' id="cell5" onClick={() => clickHandler('cell5')}></div>
        <div className='cell' id="cell6" onClick={() => clickHandler('cell6')}></div>
        <div className='cell' id="cell7" onClick={() => clickHandler('cell7')}></div>
        <div className='cell' id="cell8" onClick={() => clickHandler('cell8')}></div>
        <div className='cell' id="cell9" onClick={() => clickHandler('cell9')}></div>
      </div>

    <div>
        <button id='reset-button' onClick={() => { window.location = "/" }}>Reset Game</button>
      </div>

      </div>

    </>
  )
}

export default App
