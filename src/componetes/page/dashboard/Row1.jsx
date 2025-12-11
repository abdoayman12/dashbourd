import { Stack, useTheme } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import Card from './card';
import { data1, data2, data3, data4 } from './data';

function Row1() {
    const theme = useTheme();
    let cardData = [
        {
            id: 1,
            icon: <EmailIcon sx={{color: theme.palette.secondary.main}}/>,
            title: '12,400',
            body: 'email sent',
            increase: '14',
            data: data1,
            color: 'nivo'
        },
        {
            id: 2,
            icon: <PointOfSaleIcon sx={{color: theme.palette.secondary.main}}/>,
            title: '500,440',
            body: 'sales obtained',
            increase: '20',
            data: data2,
            color: 'category10'
        },
        {
            id: 3,
            icon: <PersonAddIcon sx={{color: theme.palette.secondary.main}}/>,
            title: '32,700',
            body: 'new clints',
            increase: '5',
            data: data3,
            color: 'accent'
        },
        {
            id: 4,
            icon: <TrafficIcon sx={{color: theme.palette.secondary.main}}/>,
            title: '1,545,367',
            body: 'Traffic Received',
            increase: '43',
            data: data4,
            color: 'paired'
        },
    ]
    return (
        <Stack justifyContent={{xs: 'center', sm: 'center', md: "space-between"}} flexWrap={"wrap"} gap={1} direction={"row"}>
            {
                cardData.map(card => {
                    return(
                        <Card
                            key={card.id}
                            title={card.title}
                            body={card.body}
                            icon={card.icon}
                            data={card.data}
                            increase={card.increase}
                            color = {card.color}
                        />
                    )
                })
            }
        </Stack>
    )
}

export default Row1;
