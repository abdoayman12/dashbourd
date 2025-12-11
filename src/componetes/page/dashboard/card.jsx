import { ResponsivePie } from '@nivo/pie';
import { Paper, Stack, useTheme } from '@mui/material';

function Card({icon, title, body, data, increase, color}) {
    return (
        <Paper sx={{
                display: 'flex',
                justifyContent: 'space-between', 
                alignItems: 'center', 
                minWidth: '353px', 
                padding: '15px',
                flexGrow: 1,
            }}>
            <Stack gap={1.5} className='left'>
                {icon}
                <span>{title}</span>
                <h5 style={{textTransform: 'capitalize'}}>{body}</h5>
            </Stack>
            <Stack alignItems={'center'} className='right'>
                <div style={{height: '80px', width: '80px',}}>
                    <MyPie data={data} colorPio={color}/>
                </div>
                <h5>+{increase}%</h5>
            </Stack>
        </Paper>
    )
}

const MyPie = ({ data , colorPio/* see data tab */ }) => {
    const theme = useTheme();
    return(
        <ResponsivePie /* or Pie for fixed dimensions */
            data={data}
            theme={{
                "text": {
                    "fontSize": 11,
                    "fill": theme.palette.text.primary,
                    "outlineWidth": 0,
                    "outlineColor": "#ffffff"
                },
                "axis": {
                    "domain": {
                        "line": {
                            "stroke": theme.palette.divider,
                            "strokeWidth": 1
                        }
                    },
                    "legend": {
                        "text": {
                            "fontSize": 15,
                            "fontWeight": 800,
                            "fill": theme.palette.text.primary,
                            "outlineWidth": 0,
                            "outlineColor": "#ffffff"
                        }
                    },
                    "ticks": {
                        "line": {
                            "stroke": theme.palette.divider,
                            "strokeWidth": 1
                        },
                        "text": {
                            "fontSize": 11,
                            "fill": theme.palette.text.primary,
                            "outlineWidth": 0,
                            "outlineColor": "#ffffff"
                        }
                    }
                },
                "grid": {
                    "line": {
                        "stroke": theme.palette.divider,
                        "strokeWidth": 1
                    }
                },
                "legends": {
                    "title": {
                        "text": {
                            "fontSize": 11,
                            "fill": theme.palette.text.primary,
                            "outlineWidth": 0,
                            "outlineColor": "#ffffff"
                        }
                    },
                    "text": {
                        "fontSize": 11,
                        "fill": theme.palette.text.primary,
                        "outlineWidth": 0,
                        "outlineColor": "#ffffff"
                    },
                    "ticks": {
                        "line": {},
                        "text": {
                            "fontSize": 10,
                            "fill": theme.palette.text.primary,
                            "outlineWidth": 0,
                            "outlineColor": "#ffffff"
                        }
                    }
                },
                "annotations": {
                    "text": {
                        "fontSize": 13,
                        "fill": theme.palette.text.primary,
                        "outlineWidth": 2,
                        "outlineColor": "#ffffff",
                        "outlineOpacity": 1
                    },
                    "link": {
                        "stroke": "#000000",
                        "strokeWidth": 1,
                        "outlineWidth": 2,
                        "outlineColor": "#ffffff",
                        "outlineOpacity": 1
                    },
                    "outline": {
                        "stroke": "#000000",
                        "strokeWidth": 2,
                        "outlineWidth": 2,
                        "outlineColor": "#ffffff",
                        "outlineOpacity": 1
                    },
                    "symbol": {
                        "fill": "#000000",
                        "outlineWidth": 2,
                        "outlineColor": "#ffffff",
                        "outlineOpacity": 1
                    }
                },
                "tooltip": {
                    // @ts-ignore
                    "wrapper": {},
                    "container": {
                        "background": theme.palette.background.paper,
                        "color": theme.palette.text.primary,
                        "fontSize": 12
                    },
                    "basic": {},
                    "chip": {},
                    "table": {},
                    "tableCell": {},
                    "tableCellValue": {}
                }
            }}
            colors={{ scheme: colorPio}}
            margin={{ top: 10, right: 0, bottom: 10, left: 0 }}
            innerRadius={0.7}
            enableArcLabels = {false}
            enableArcLinkLabels = {false}
            padAngle={0.6}
            cornerRadius={2}
            activeOuterRadiusOffset={7}
        />
    )
}

export default Card;
