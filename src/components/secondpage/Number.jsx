import { useState } from "react";
import styled from "styled-components";

const Number = ( {error,selected, setSelected}) => {
    const arrNumber = [1, 2, 3, 4, 5, 6];

    return (
        <Mai>
            <p className="error">{error}</p>
            <div className="flex">
                {arrNumber.map((value, i) => (
                    <Bo
                        isselected={value === selected}
                        onClick={() => setSelected(value)}
                        key={i}>{value}
                    </Bo>
                ))}
            </div>
            <p>Select Number</p>
        </Mai>

    )
}

export default Number;

const Bo = styled.div`
    height:72px;
    width:72px;
    border:1px solid black;
    display:grid;
    place-items:center;
    font-size:24px;
    font-weight:700;
    background-color:${(props) => props.isselected ? "black" : "white"};
    color:${(props) => props.isselected ? "white" : "black"};
    cursor:pointer;

`;
const Mai = styled.div`
.error{
color:red;}
.flex{
display:flex;
gap:24px;
}
p{
    font-size:24px;
    font-weight:400;
}

`
