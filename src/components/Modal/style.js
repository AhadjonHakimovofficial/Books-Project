import styled from "styled-components";
import Close from "../../assets/icons/close.svg?react"
import Link from "../../assets/icons/link.svg?react"
import Date from "../../assets/icons/date.svg?react"


const Blur = styled.div`
width: 100%;
height: 100vh;
background-color: rgba(21,21,21,0.48);
position: absolute;
z-index: 999;
top: 0;
left: 0;
bottom: 0;
top: 0;
display: grid;
place-content: center;
`
const Icons = styled.div``

Icons.Link = styled(Link)`
position: absolute;
left: 16px;
top: 63%;
opacity: 0.5;
`

Icons.Date = styled(Date)`
position: absolute;
left: 16px;
top: 63%;
opacity: 0.5;
`


const Form = styled.div`
width: 430px;
height: 610px;
background-color: rgba(254,254,254,1);
border-radius: 12px;
box-shadow: 4px 4px 32px rgba(51, 51, 51, 0.04);
padding: 10px 28px;
display: flex;
flex-direction: column;
`
const Box = styled.div`
display: flex;
flex-direction: ${({ type }) => (type === "tittle" ? 'row' : `column`)};
margin-bottom: ${({ type }) => (type === "tittle" ? `12px` : "10px")};
align-items: start;
justify-content: space-between;
gap: 4px;
position: relative;

`

const Input = styled.input`
padding: 10px 12px ;
padding-left: ${({ type }) => (type === `icon` ? "48px" : "16px")};
width: 100%;
border-radius: 6px;
border: 1px solid rgba(235, 235, 235, 1);
&::placeholder{
    color: #bdbdbd;
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 120%;
}
`

const Button = styled.button`
width: 100%;
display: grid;
place-content: center;
padding: 14px 16px;
background-color: ${({ type }) => (type === "submit" ? "rgba(98, 0, 238, 1)" : "#fff")};
color:  ${({ type }) => (type === "submit" ? "#fff" : "rgba(98, 0, 238, 1)")};
font-size: 16px;
display: flex;
align-items: center;
gap: 15px;
border: ${({ type }) => (type === " submit" ? "2px solid #fff" : "2px solid rgba(98, 0, 238, 1)")};
border-radius: 6px;
cursor: pointer;
transition: 0.4s;
&:hover{
    opacity: 0.9;
}
`

export {
    Blur,
    Form,
    Box,
    Close,
    Input,
    Icons,
    Button,

}