import { useState } from 'react';
import './App.css'
import Startgame from './components/Startgame';
import GamePlay from './components/secondpage/GamePlay';


function App() {
  const [isGamestarted,setIsGamestarted]=useState(false);

  const toggleGamePlay=()=>{
    setIsGamestarted((prev)=>!prev);
  };

  return(
    <>
      {isGamestarted ? <GamePlay/> : <Startgame toggle={ toggleGamePlay}/>}
    </>
  )
}

export default App
