import styled from "styled-components"

const Totalscore = ({score}) => {
    return (
        <div>
            <Box>
                <h1>{score}</h1>
                <p>Total Score</p>
            </Box>
        </div>
    )
}

export default Totalscore;

const Box = styled.div`
    max-width:200px;
    text-align:center;

 h1{
 font-size:100px;
 line-height:100px;
 }
 p{
    font-weight:500px;

 font-size:25px;
 }
`;