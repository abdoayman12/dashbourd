import { Box, Typography, useTheme } from '@mui/material'
import React from 'react'

function HeaderPage({title, subtitle}) {
    const theme =  useTheme();
    return (
        <Box>
            <Typography variant='h5' mb={1} color={theme.palette.info.light} fontWeight='bold' >
                {title}
            </Typography>
            <Typography variant='body2'>
                {subtitle}
            </Typography>
        </Box>
    )
}

export default HeaderPage;
