import { ResponsiveBar } from '@nivo/bar';
import { data } from './data';
import { useTheme } from '@mui/material';
import HeaderPage from '../../headerPage';




export const MyBar = ({ data, isdash = false /* see data tab */ }) => {
    const theme = useTheme();
    return(
        <ResponsiveBar /* or Bar for fixed dimensions */
            data={data}
            theme={{
                    "text": {
                        "fontSize": 11,
                        "fill": "#333333",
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
                                "fill": "#333333",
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
                                "fill": "#333333",
                                "outlineWidth": 0,
                                "outlineColor": "#ffffff"
                            }
                        }
                    },
                    "annotations": {
                        "text": {
                            "fontSize": 13,
                            "fill": "#333333",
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
                }
            }
            keys={[
                'Spain',
                'France',
                'Germany',
            ]}
            indexBy="year"
            labelSkipWidth={12}
            labelSkipHeight={12}
            borderColor="black"
            legends={[
                {
                    dataFrom: 'keys',
                    anchor: 'bottom-right',
                    direction: 'column',
                    translateX: 120,
                    itemsSpacing: 3,
                    itemWidth: 100,
                    itemHeight: 16
                }
            ]}
            axisBottom={ { legend: isdash ? "" : 'Years', legendOffset: 35 }}
            axisLeft={ { legend: isdash ? "" : 'Salary/Month', legendOffset: -55 }}
            margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
        />
    )
}

function BarChart() {
    return (
        <div style={{height: '75vh'}}>
            <HeaderPage title="Bar Chart" subtitle="Simple Bar Chart Example"/>
            <MyBar isdash = {false} data={data}/>
        </div>
    )
}

export default BarChart;
