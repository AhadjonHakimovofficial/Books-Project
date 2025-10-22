import React from 'react'
import { Box, HeaderCom, Icons, InnerWrapp } from './style'

const Header = () => {
    return (
        <HeaderCom>
            <InnerWrapp>
                <Box>
                    <Icons.logo />
                    <p><span>Books</span> List</p>
                </Box>
            </InnerWrapp>
            <InnerWrapp></InnerWrapp>
        </HeaderCom>
    )
}

export default Header