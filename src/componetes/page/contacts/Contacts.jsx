import { Box } from '@mui/material';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { columns, rows } from './data';
import HeaderPage from '../../headerPage';

function Contacts() {
    return (
        <div>
            <HeaderPage title="CONTACTS" subtitle="List of Contacts for Future Reference" />
            <Box sx={{ height: 700, width: '98%', mx: 'auto', mt: 3 }}>
                <DataGrid 
                slots={{
                    toolbar: GridToolbar,
                }}
                rows={rows} 
                // @ts-ignore
                columns={columns} />
            </Box>
        </div>
    )
}

export default Contacts;