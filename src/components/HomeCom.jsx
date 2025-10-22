import React, { useState } from 'react'
import { Container, Rectangle, Wrapper } from './style'
import Header from './Header'
import Title from './TitleBtn'
import Cards from './Cards'
import Modal from './Modal'

const HomeCom = () => {

  let [toggle, setToggle] = useState(false)
  let [isTrue, setIsTrue] = useState(false)
  let [cardID, setcardID] = useState(null)
  let [searchVal, setSearchVal] = useState("")
  let [cardLengt, setCardLengt] = useState(0)
  let [threeParam, setthreeParam] = useState("")



  const showHide = (prop, isTrue, threeParam) => {
    setToggle(prop)
    setthreeParam(threeParam)
    if (cardID) setIsTrue(isTrue)
  }




  const getCardId = (id) => {
    console.log(id, "Home");
    setcardID(id)
    setToggle(true)

  }

  const setSearchValue = (prop) => setSearchVal(prop)
  const getLengthValue = (prop) => setCardLengt(prop)


  return (
    <>
      <Wrapper>
        <Rectangle />
        {
          toggle && <Modal callFunction={showHide} cardID={cardID} callFunction2={showHide} threeParam={threeParam} />
        }

        <Container>
          <Header />
          <Title getShowHideAction={showHide}
            getSearchValue={setSearchValue}
            cardLengt={cardLengt}
          />
          <Cards isTrue={isTrue}
            toggle={toggle}
            getCardId={getCardId}
            searchVal={searchVal}
            getLength={getLengthValue} />
        </Container>
      </Wrapper>
    </>
  )
}

export default HomeCom