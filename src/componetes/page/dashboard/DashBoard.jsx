import Row1 from './Row1';
import { Button, Stack } from '@mui/material';
import './DashBoard';
import Row2 from './Row2';
import Row3 from './Row3';
import HeaderPage from '../../headerPage';

function DashBoard() {
    return (
        <div>
            <Stack direction={"row"} justifyContent='space-between' alignItems='center' mb={2}>
                <HeaderPage title='DASHBOARD' subtitle='Welcome to your dashboard' />
                <div style={{textAlign: 'right', marginBottom: '15px'}}>
                    <Button variant='contained' sx={{padding: '6px 8px', textTransform: 'capitalize'}}>
                        download reports
                    </Button>
                </div>
            </Stack>
            <Row1 />
            <Row2 />
            <Row3 />
        </div>
    )
}

export default DashBoard;
