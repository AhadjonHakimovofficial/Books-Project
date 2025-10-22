import styled from "styled-components";
import Plus from "../../assets/icons/plus.svg?react"
const Wrapper = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
`

const TextWrapper = styled.div`
display: flex;
flex-direction: column;
align-items: start;
color: white;
gap: 13px;
`

const FormWrap = styled.div`
display: flex;
align-items: center;
gap: 24px;
`


const Input = styled.input`
padding: 14px 16px;
width: 320px ;
border: 1px solid rgba(235, 235, 235, 1);
border-radius: 6px;
outline: none;
font-size: 16px;
&::placeholder{
    color: rgba(0,0,0,.1);
    font-size: 16px;
}
`

const Button = styled.button`
padding: 14px 16px;
background-color: rgba(98, 0, 238, 1);
color: rgba(254, 254, 254, 1);
font-size: 16px;
display: flex;
align-items: center;
gap: 15px;
border: 1px solid #f8f8f8;
border-radius: 6px;
transition: 0.4s;
&:hover{
    border: 1px solid rgba(98, 0, 238, 1);
    cursor: pointer;
}

`

export {
    Wrapper,
    TextWrapper,
    FormWrap,
    Input,
    Button,
    Plus,
}