import React from 'react'
import { Box, HeaderCom, Icons, InnerWrapp, } from './style'

const Header = () => {
    return (
        <HeaderCom>
            <InnerWrapp>
                <Box>
                    <Icons.logo />
                    <p style={{cursor:"pointer"}}><span>Books</span> List</p>
                </Box>

            </InnerWrapp>
            <InnerWrapp>
                <Icons.Bell />
                <Icons.UserImage />
            </InnerWrapp>
        </HeaderCom>
    )
}

export default Header