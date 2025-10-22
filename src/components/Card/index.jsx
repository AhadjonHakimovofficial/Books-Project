import React, { useState } from 'react'
import { Delate, EditDelateWrapper, Edit, Wrapper, OpenLink } from './style'

const Card = ({ obj: { tittle, author, link, published, pages, description, id },
    cardCallFuncton,
    getCardId,
}) => {


    let [linkTab, setLinkTab] = useState()

    let delateData = (CardID) => {
        fetch(`https://68eeb19ab06cc802829b16a5.mockapi.io/api/v1/library/${CardID}`, {
            method: "DELETE"
        }).then(({ status }) => status >= 200 && status < 300 && cardCallFuncton(true))
    }


    let editData = (CardID) => getCardId(CardID);


    let LikAction = () => {
        setLinkTab(link)
    }
    return (
       
            <Wrapper onClick={LikAction}>
            <div >
                <OpenLink target='_blank' href={`${linkTab}`}>
                    <h1 style={{ fontSize: "16px", marginBottom: "6px" }}>{`${tittle}`}</h1>
                    <p style={{ fontSize: "14px", lineHeight: "150%" }}>{`${description}`}</p>
                </OpenLink>

                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <p>{`${author} :  `}{`${new Date(published).getFullYear()} -year`} </p>
                    <span style={{ padding: "2px 12px", backgroundColor: "rgba(239, 230, 253, 1)", borderRadius: "8px", color: "rgba(150, 84, 244, 1)" }}> {`${pages}`}</span>
                </div>
                <EditDelateWrapper className='delate' onClick={() => delateData(id)}>
                    <Delate style={{ with: "10px" }} />
                </EditDelateWrapper >
                <EditDelateWrapper className='edit' onClick={() => editData(id)}>
                    <Edit style={{ with: "10px" }} />
                </EditDelateWrapper >
            </Wrapper >
    )
}

export default Card