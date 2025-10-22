import styled from "styled-components";
import Delate from "../../assets/icons/delate.svg?react"
import Edit from "../../assets/icons/edit.svg?react"

const Wrapper = styled.div`
max-width: 400px;
min-width: 350px;
width: 100%;
height: 190px;
border-radius: 12px;
border: 1px solid rgba(235, 235, 235, 1);
background-color: rgba(254, 254, 254, 1);
box-shadow: 4px 0 24px rgba(51, 51, 51, 0.08);
display: flex;
flex-direction: column;
gap: 16px;
padding: 32px;
position: relative;

&:hover{
   .delate, .edit{
    visibility: visible;
   } 
}

`

const EditDelateWrapper = styled.div`
display: grid;
place-content: center;
width:25px;
height: 25px;
background-color: ${({ className: c }) => c === "edit" ? 'rgba(98, 0, 238, 1)' : 'rgba(255, 77, 79, 1)'};
border-radius:6px ;
position: absolute;
right: ${({ className: c }) => c === "delate" ? '30px' : '3px'};
top: 3px;
cursor: pointer;
visibility: hidden;
`

const OpenLink = styled.a`
text-decoration: none;
color: rgba(51, 51, 51, 1);
`

export {
    Wrapper,
    EditDelateWrapper,
    Delate,
    Edit,
    OpenLink,
}