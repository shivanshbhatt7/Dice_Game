
import styled from 'styled-components';
import Button from './Button.jsx'

const Startgame = ({toggle}) => {
  return (
    <Container>
      <img src="/images/dice.png" alt="Dice" />
      <div className='content'>
        <h1>Dice Game</h1>
        <Button 
          onClick={toggle}
          text="Play Game"
        />
      </div>
    </Container>
  )
}

export default Startgame;

const Container = styled.div`
    display:flex;
    .content{
    display:flex;
    flex-direction: column;
    justify-content:center;
    }
    max-width:1180px;
    h1{
        font-size:96px;
        white-space:nowrap;
        margin-bottom:0px;
    }
`;