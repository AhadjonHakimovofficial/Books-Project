import styled from "styled-components";

const CardsWrap = styled.div`
height: 420px;
overflow-y: scroll;
display: grid;
grid-template-columns: repeat(3,1fr);
gap: 24px;


  &::-webkit-scrollbar {
    width: 8px;
    
    
  }
  
  &::-webkit-scrollbar-track {
    background: #fff; 
    border-radius: 30px;
    border: 1px solid rgba(21, 21, 21, 1);
  }

  &::-webkit-scrollbar-thumb {
      background: #333333; 
      border-radius: 10px;
    }
    
    &::-webkit-scrollbar-thumb:hover {
        width: 30px;
        cursor: grab;
  }

    &::-webkit-scrollbar-thumb:active {
        width: 30px;
        cursor: grabbing;
  }
`



export {
  CardsWrap,
}