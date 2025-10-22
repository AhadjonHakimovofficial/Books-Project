import React, { useEffect, useState } from 'react'
import Card from '../Card'
import { CardsWrap } from './style'
// Cards
const Cards = ({ isTrue, toggle, getCardId, searchVal, getLength }) => {

  let [dataOriginal, setDataOriginal] = useState([])
  let [data, setData] = useState([])
  let [delProp, setdelProp] = useState(false)

  let getData = () => {
    fetch("https://68eeb19ab06cc802829b16a5.mockapi.io/api/v1/library")
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setDataOriginal(res)
        getLength(res.length)
      })

  }


  console.log(searchVal);

  const callDelete = (prop) => {
    setdelProp(prop)
  }


  useEffect(() => {
    getData()
    setdelProp(false)

  }, [isTrue, toggle, delProp])




  useEffect(() => {
    if (searchVal) {
      let newArr = data.filter((obj) => obj.tittle.toLowerCase().includes(searchVal.toLowerCase()))
      setData(newArr)
      getLength(newArr.length)
    } else {
      setData(dataOriginal)
      getLength(dataOriginal.length)
    }

  }, [searchVal])


  // console.log(data, "mna");
  return (
    <CardsWrap>
      {
        data.map((obj) => {

          return <Card key={obj.id} obj={obj} cardCallFuncton={callDelete} getCardId={getCardId} />

        })
      }

    </CardsWrap>
  )
}

export default Cards