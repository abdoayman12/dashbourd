import { Box } from '@mui/material';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { columns, rows } from './data';
import HeaderPage from '../../headerPage';

function Invoices() {
    return (
        <div>
            <HeaderPage title="INVOICES" subtitle="List of Invoices Balances" />
            <Box mt={3} sx={{ height: 700, width: '98%', mx: 'auto'}}>
                <DataGrid 
                checkboxSelection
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

export default Invoices;