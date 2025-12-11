import * as React from 'react';
import { createTheme, styled, ThemeProvider } from '@mui/material';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import TopBar from './componetes/topBar';
import SlideBar from './componetes/slideBar';
import { getDisgn } from './theme';
import { Outlet } from 'react-router-dom';

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));
function App() {
  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState(() => localStorage.getItem("colorPage") ?? "light");
  function changeMainColor(value){
    setMode(value);
  }
  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
  // @ts-ignore
  const theme = React.useMemo(() => createTheme(getDisgn(mode)), [mode]) 
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        {/* top bar */}
        <TopBar open={open} handleDrawerOpen={handleDrawerOpen} setMode={changeMainColor}/>
        {/* top bar */}

        {/* slide bar */}
        <SlideBar open={open} handleDrawerClose={handleDrawerClose}/>
        {/* slide bar */}
        
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;