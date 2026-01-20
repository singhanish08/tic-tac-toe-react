import React,{useEffect, useState} from 'react';
import logo from './logo.svg';
import './App.css';
import Block from "./components/Block";

function App() {

  const [state,setState]=useState(Array(9).fill(null));
  const [currentTurn,setcurrentTurn]=useState("X");

  const checkWinner=(state: any[]) => {
    const winPatterns=[
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ];

    for(const pattern of winPatterns){
      const [a,b,c]=pattern;
      if(state[a] && state[a]===state[b] && state[a]===state[c]){
        return true;
      }
    }
    return false;
  }

  const handleBlockClick = (index: number) => {
  if (state[index]) return;

  const stateCopy = [...state];
  stateCopy[index] = currentTurn;

  setState(stateCopy);
  setcurrentTurn(currentTurn === "X" ? "O" : "X");
};
  
 useEffect(() => {
    const win = checkWinner(state);
    if (win) {
      setTimeout(() => {
        alert(`${currentTurn === "X" ? "O" : "X"} won the game`);
      }, 100);
    }
  }, [state]);



  return (
    <div className="board">
      <div className="row">
        <Block onClick={() => handleBlockClick(0)} value={state[0]}/>
        <Block onClick={() => handleBlockClick(1)} value={state[1]}/>
        <Block onClick={() => handleBlockClick(2)} value={state[2]}/>
      </div>
      <div className="row">
        <Block onClick={() => handleBlockClick(3)} value={state[3]} />
        <Block onClick={() => handleBlockClick(4)} value={state[4]}/>
        <Block onClick={() => handleBlockClick(5)} value={state[5]}/>
      </div>
      <div className="row">
        <Block onClick={() => handleBlockClick(6)} value={state[6]}/>
        <Block onClick={() => handleBlockClick(7)} value={state[7]}/>
        <Block onClick={() => handleBlockClick(8)} value={state[8]}/>
      </div>
    </div>  

    

  );
}

export default App;
