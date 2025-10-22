import styled, { css } from "styled-components";
import Logo from "../../assets/icons/logo.svg?react"
import Bell from "../../assets/icons/Bell.svg?react"
import UserImage from "../../assets/icons/UserImage.svg?react"


const Icons = styled.div``;
Icons.logo = styled(Logo)`
cursor: pointer;`
Icons.Bell = styled(Bell)`
transition: 0.4s;
&:hover{
    transform: scale(1.2);
    transition: 0.4s;
    cursor: pointer;
}
`
Icons.UserImage = styled(UserImage)`
cursor: pointer;
transition: 0.4s;
&:hover{
    transform: scale(1.2);
    transition: 0.4s;
    cursor: pointer;
}
`


const HeaderCom = styled.div`
padding: 20px 0 ;
display: flex;
justify-content: space-between;
`
const InnerWrapp = styled.div`
display: flex;
align-items:  center;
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