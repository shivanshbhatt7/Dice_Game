import Totalscore from "./Totalscore"
import Number from "./Number"
import styled from "styled-components"
import Rolldice from "./Rolldice"
import { useState } from "react"
import Rules from "./Rules"

const GamePlay = () => {
  const [score, setScore] = useState(0);
  const [currdice, setCurrdice] = useState(1);
  const [selected, setSelected] = useState();
  const [error, setError] = useState("");
  const generatenum = (min, max) => {
    return (Math.floor(Math.random() * (max - min) + min));   
  };
  const roledice = () => {
    if(!selected){
      setError("You have not selected any number")
      return;
    }else{
      setError("");
    }
    const ran = generatenum(1, 7);
    setCurrdice((prev) => ran);
    if (selected===ran) {
      setScore((prev)=>prev+ran);
    }else{
      setScore((prev)=>prev-2);
    }
    setSelected(undefined);
  };
  const resetscore=()=>{
    setScore(0);
  }
  
  return (
    <Main>
      <div className="upper">
        <Totalscore  score={score}/>
        <Number error={error} selected={selected} setSelected={setSelected} />
      </div>
      <Rolldice resetscore={resetscore} currdice={currdice} roledice={roledice} />
      
    </Main>
  )
}

export default GamePlay;

const Main = styled.div`
  .upper{
    display:flex;
    justify-content:space-between;
    padding:20px 40px;
  }
`
