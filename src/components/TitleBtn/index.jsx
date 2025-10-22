import React, { useEffect, useState } from 'react'
import { Button, FormWrap, Input, Plus, Wrapper } from './style'
import { TextWrapper } from './style'
// Tittle
const Title = ({ getShowHideAction, getSearchValue, cardLengt }) => {


    let clickAction = () => {
        getShowHideAction(true,false,"add")

    }




    const changeAction = ({ target: { value } }) => getSearchValue(value)

    return (
        <Wrapper>
            <TextWrapper>
                <h1 style={{ fontSize: "36px" }}>You’ve got <span style={{ color: "rgba(98, 0, 238, 1)" }}>{cardLengt || 0} book</span>   </h1>
                <p style={{ fontSize: "20px" }}>Your task today</p>
            </TextWrapper>
            <FormWrap>
                <Input placeholder='Serach by book name' onChange={changeAction} />
                <Button onClick={clickAction}>
                    <Plus />
                    Create a book
                </Button>
            </FormWrap>
        </Wrapper >
    )
}

export default Title