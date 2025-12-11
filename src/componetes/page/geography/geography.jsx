import { ResponsiveChoropleth } from '@nivo/geo';
import { dataGeography } from './data';
import { world_countries } from './world_countries';
import { useTheme } from '@mui/material';
import HeaderPage from '../../headerPage';

export const MyChoropleth = ({ data , isdash = false/* see data tab */ }) => {
    const theme = useTheme();
    return(
        <ResponsiveChoropleth /* or Choropleth for fixed dimensions */
            data={data}
            features={world_countries.features}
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
                            "fill": theme.palette.text.secondary,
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
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            colors="spectral"
            domain={[0, 1000000]}
            unknownColor="#666666"
            label="properties.name"
            valueFormat=".2s"
            enableGraticule={false}
            graticuleLineColor="#dddddd"
            borderWidth={1.1}
            borderColor="#fff"
            projectionScale={isdash ? 70 : 140}
            
            legends={[
                {
                    anchor: 'bottom-left',
                    direction: 'column',
                    justify: true,
                    translateX: 20,
                    translateY: -80,
                    itemsSpacing: 0,
                    itemWidth: 94,
                    itemHeight: 18,
                    itemDirection: 'left-to-right',
                    itemTextColor: theme.palette.text.primary,
                    itemOpacity: isdash ? 0 : 0.85,
                    symbolSize: 18
                }
            ]}
        />
    )
}

function Geography() {
    const theme = useTheme();
    return (
        <>
            <HeaderPage title="GEOGRAPHY" subtitle="Simple Geography Chart"/>
            <div style={{height: '85vh', border: `1px solid ${theme.palette.text.primary}`, borderRadius: '5px', marginTop: '10px' }}>
                <MyChoropleth isdash = {false} data={dataGeography}/>
            </div>
        </>
    )
}

export default Geography;