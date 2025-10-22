import styled, { css } from "styled-components";
import Logo from "../../assets/icons/logo.svg?react"


const Icons = styled.div``;
Icons.logo = styled(Logo)``;

const HeaderCom = styled.div`
`
const InnerWrapp = styled.div`
display: flex;
align-items: center;
gap: 24px;
`

const Box = styled.div`
display: flex;
align-items: center;
gap: 15px;

p{
    font-family: sans-serif;
font-weight: 700;
font-size: 18px;
line-height: 120%;
letter-spacing: 3.2%;
color: #fff;
span{
    color: rgba(98, 0, 238, 1);
}
}

`



export {
    HeaderCom,
    InnerWrapp,
    Box,
    Icons,
}