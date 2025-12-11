import { DataGrid } from '@mui/x-data-grid';
import { rows } from './data';
import { Box, Typography, useTheme } from '@mui/material';
import { AdminPanelSettingsOutlined, LockOpenOutlined, SecurityOutlined } from '@mui/icons-material';
import HeaderPage from '../../headerPage';

function Team() {
    const theme = useTheme();
    // coloumns table bt mty UI
    const columns = [
        { field: "ID", headerName: "ID", align: 'center', headerAlign: 'center', width: 33,},
        { field: "name", headerName: "Name", align: 'center', headerAlign: 'center',},
        { field: "email", headerName: "Email", align: 'center', headerAlign: 'center', flex: 1,},
        { field: "age", headerName: "age", align: 'center', headerAlign: 'center',},
        { field: "phone", headerName: "Phone",  align: 'center', headerAlign: 'center', width: 150,},
        { field: "access", headerName: "Access",  align: 'center', headerAlign: 'center', width: 150, renderCell: ({row}) =>{
            return(
                <Box sx={{
                    p: '5px',
                    mt: '9px',
                    borderRadius: '5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-evenly',
                    background: row.access === 'Admin' 
                        ? theme.palette.primary[localStorage.getItem("colorPage")]
                        : row.access === 'Manager'
                        ? theme.palette.secondary[localStorage.getItem("colorPage")]
                        : '#3da58a',
                    }}>
                    {
                        row.access === 'Admin'
                            ? <AdminPanelSettingsOutlined style={{fontSize: '20px', color: '#fff'}}/>
                            : row.access === 'Manager'
                            ? <SecurityOutlined style={{fontSize: '20px', color: '#fff'}}/>
                            : <LockOpenOutlined style={{fontSize: '20px', color: '#fff'}}/>
                    }
                    <Typography sx={{fontSize: 15, color: '#fff'}} variant='body1'>{row.access}</Typography>
                </Box>
            )
        }},
    ];
    return (
        <Box sx={{ height: 600, width: '98%', mx: 'auto'}}>
            <HeaderPage title="TEAM" subtitle="Managing the Team Members"/>
            <DataGrid sx={{mt: 3}} rows={rows} 
            // @ts-ignore
            columns={columns} />
        </Box>
    )
}

export default Team;
