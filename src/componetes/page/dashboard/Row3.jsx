import { Box, Paper, Stack, Typography, useTheme } from '@mui/material'
import { MyPie } from '../pie/pie'
import { MyBar } from '../barChart/BarChart'
import { data } from '../barChart/data'
import {dataGeography} from '../geography/data';
import { MyChoropleth } from '../geography/geography'
import { dataPie } from '../pie/data'

function Row3() {
    const theme = useTheme();
    return (
        <Stack mt={3} direction={"row"} gap={1} flexWrap={"wrap"}>
            <Paper sx={{width: "28%", flexGrow: 1, minWidth: 380}}>
                <Typography
                    variant='h6'
                    padding={"30px 30px 0 30px"}
                    color={theme.palette.secondary.main}
                >
                    Campaign
                </Typography>
                <Box sx={{height: 350}}>
                    <MyPie isdash = {true} data={dataPie}/>
                </Box>
                <Typography
                    variant='h6'
                    mt={1.5}
                    align='center'
                >
                    $48,352 revenue generated
                </Typography>
                <Typography
                    variant='body2'
                    align='center'
                    px={0.7}
                    pb={3}
                >
                    Includes extra misc expenditures and costs
                </Typography>
            </Paper>
            <Paper sx={{ width: "33%", flexGrow: 1, minWidth: 380}}>
                <Typography padding={"30px 30px 0 30px"} variant='h6' color={theme.palette.secondary.main}>Sales Quantity</Typography>
                <Box sx={{height: 350,}}>
                    <MyBar isdash = {true} data={data}/>
                </Box>
            </Paper>
            <Paper sx={{width: "33%", flexGrow: 1, minWidth: 380,}}>
                <Typography padding={"30px 30px 30px 30px"} variant='h6' color={theme.palette.secondary.main}>Geography Based Traffic</Typography>
                <Box sx={{height: 450,}}>
                    <MyChoropleth isdash = {true} data={dataGeography}/>
                </Box>
            </Paper>
        </Stack>
    )
}

export default Row3;
