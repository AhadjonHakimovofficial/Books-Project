import styled from "styled-components";

const Wrapper = styled.div`
height: 100vh;
background-color: #f8f8f8;
position: relative;
overflow: hidden;
`

const Rectangle = styled.div`
width: 1130px;
height: 1350px;
 background-color: #333333;
 border-radius: 50px;
 transform: rotate(55deg) translate(-700px, -180px);
`

const Container = styled.div`
    height: 100vh;
    position: absolute;
    z-index: 100;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    border: 2px solid red;
    max-width: 1300px;
    width: 100%;
    margin: 0 auto;
    padding: 30px;
`

export {
    Wrapper,
    Rectangle,
    Container,
}