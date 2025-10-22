import React, { useEffect, useState, } from 'react'
import { Blur, Box, Button, Close, Form, Icons, Input, } from './style'
// Modal
const Modal = ({ callFunction, cardID, callFunction2, threeParam }) => {

    let [obj, setObject] = useState({})


    let closeAction = (type) => {
        if (type) {
            addData()
        } else {

            callFunction(false)
        }
    }

    const GetValue = ({ target: { value, id: key } }) => {
        setObject({ ...obj, [key]: value })
    }

    const addData = () => {
        if (cardID) {
            fetch(`https://68eeb19ab06cc802829b16a5.mockapi.io/api/v1/library/${cardID}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify(obj)
            }).then(({ status }) => status >= 200 && 300 > status && callFunction(false, true))
        } else {
            fetch("https://68eeb19ab06cc802829b16a5.mockapi.io/api/v1/library/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify(obj)
            }).then(({ status }) => status >= 200 && 300 > status && callFunction(false, true))
        }
    }



    const getCardIdData = (id) => {
        if (id && threeParam!=="add") {
            fetch(`https://68eeb19ab06cc802829b16a5.mockapi.io/api/v1/library/${id}`
            )
                .then((res) => res.json())
                .then((res) => {
                    setObject(res)
                    callFunction2(true)
                })
        }

    }

    useEffect(() => getCardIdData(cardID), [cardID])


    return (
        <Blur>
            <Form>
                <Box type="tittle">
                    <h2>Create a book</h2>
                    <Close style={{ cursor: "pointer" }} onClick={() => closeAction()} />
                </Box>


                <Box>
                    <label style={{ color: "rgba(21, 21, 21, 1)", fontSize: '14px ' }} htmlFor="tittle">Title</label>
                    <Input
                        onChange={GetValue}
                        id='tittle' placeholder='Enter your title'
                        value={obj?.tittle || ""}
                    />

                    <label style={{ marginTop: "16px", color: "rgba(21, 21, 21, 1)", fontSize: '14px ' }} htmlFor="author">Author</label>
                    <Input
                        onChange={GetValue} id='author'
                        placeholder='Enter your Author'
                        value={obj?.author || ""}
                    />

                    <label style={{ marginTop: "16px", color: "rgba(21, 21, 21, 1)", fontSize: '14px ' }} htmlFor="description">Desciption</label>
                    <textarea
                        onChange={GetValue}
                        style={{ width: "100%", height: "50px" }}
                        id='description' placeholder='Enter your Desciption'
                        value={obj?.description || ""}
                    />
                </Box>
                <Box>
                    <label style={{ marginTop: "16px", color: "rgba(21, 21, 21, 1)", fontSize: '14px ' }} htmlFor="link">Link</label>
                    <Input
                        onChange={GetValue} type="icon"
                        id='link' placeholder='Enter your Link'
                        value={obj?.link || ""}
                    />
                    <Icons.Link />
                </Box>
                <Box>
                    <label style={{ marginTop: "16px", color: "rgba(21, 21, 21, 1)", fontSize: '14px ' }} htmlFor="published">Published</label>
                    <Input
                        onChange={GetValue}
                        type="date"
                        id='published'
                        placeholder='Enter Published date'
                        value={obj?.published || ""}
                    />
                </Box>
                <Box>
                    <label style={{ marginTop: "16px", color: "rgba(21, 21, 21, 1)", fontSize: '14px ' }} htmlFor="pages">Pages</label>
                    <Input
                        onChange={GetValue} id='pages'
                        placeholder='Enter Book Pages'
                        value={obj?.pages || ""}
                    />
                </Box>

                <Box type="tittle">
                    <Button onClick={() => closeAction()} type='close'>Close</Button>
                    <Button onClick={() => closeAction("submit")} type='submit'>Submit</Button>
                </Box>

            </Form>
        </Blur>
    )
}

export default Modal