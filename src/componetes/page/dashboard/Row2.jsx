import { Box, IconButton, Paper, Stack, Typography, useTheme } from "@mui/material"
import { MyLine } from "../line/line";
import { data } from "../line/data";
import { DownloadOutlined } from "@mui/icons-material";
import { Transactions } from "./data";

function Row2() {
    const theme = useTheme();
    return (
        <Stack mt={2} gap={1.5} direction={"row"} flexWrap={'wrap'}>
            <Paper sx={{width: '70%', flexGrow: 1, p: '10px', height: 400}}>
                {/* line chart */}
                <Stack direction={"row"} justifyContent={"space-between"} alignItems={"center"}>
                    <Box>
                        <Typography 
                            fontWeight={"bold"}
                            color={theme.palette.secondary.main}
                            variant="h6"
                            mt={1}
                            mb={1}
                            ml={4}
                        >
                            Revenue Generated
                        </Typography>
                        <Typography ml={4} mb={0}>
                            $59,342,32
                        </Typography>
                    </Box>
                    <Box>
                        <IconButton 
                            // @ts-ignore
                            color="white">
                            <DownloadOutlined />
                        </IconButton>
                    </Box>
                </Stack>
                <MyLine dash = {true} data={data}/>
            </Paper>
            <Box sx={{height: 400, flexGrow: 1, overflow: 'auto'}}>
                <Paper>
                    <Typography 
                        fontWeight={"bold"}
                        color={theme.palette.secondary.main}
                        variant="h6"
                        p={1.5}
                    >
                        Recent  Transaction
                    </Typography>
                </Paper>
                {/* Transaction */}
                {
                    Transactions.map(item =>{
                        return(
                            <Paper key={item.txId} sx={{
                                mt: 1,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                p: 1
                            }}>
                                <Box>
                                    <Typography variant="body1">{item.user}</Typography>
                                    <Typography variant="body2">{item.txId}</Typography>
                                </Box>
                                <Typography variant="body1">{item.date}</Typography>
                                <Typography 
                                    bgcolor={theme.palette.error.main}
                                    variant="body1"
                                    p = {1}
                                    borderRadius={1.4}
                                    color={theme.palette.getContrastText(theme.palette.error.main)}
                                >{item.cost}</Typography>
                            </Paper>
                        )
                    })
                }
            </Box>
        </Stack>
    )
}

export default Row2;
