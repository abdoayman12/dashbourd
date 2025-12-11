import { Box, Typography, useTheme } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function NotFound() {
    const theme = useTheme()
    return (
        <Box>
            <Typography textTransform={"capitalize"} variant='h5' color={theme.palette.error.main} textAlign='center' mt={5}>
                there is no design yet for this page 404 Not Found
                <br />
                <br />
                please try again later..
            </Typography>
            <Link to='/' style={{ textDecoration: 'none' }}>
                <Typography textTransform={"capitalize"} variant='h6' color={theme.palette.primary.main} textAlign='center' mt={2}>
                    back to home page
                </Typography>
            </Link>
        </Box>
    )
}

export default NotFound
