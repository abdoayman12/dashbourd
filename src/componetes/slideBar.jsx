// @ts-ignore
import img from '../assets/IMG_٢٠٢٥٠٩١٥_٢٣١٤٤٤.jpg';
import { styled, useTheme } from '@mui/material/styles';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MuiDrawer from '@mui/material/Drawer';
import { BarChartOutlined, CalendarTodayOutlined, HelpOutlineOutlined, HomeOutlined, MapOutlined, PersonOutline, PieChartOutlineOutlined, ReceiptOutlined, TimelineOutlined } from '@mui/icons-material';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import ContactsOutlinedIcon from '@mui/icons-material/ContactsOutlined';
import { Avatar, Tooltip, Typography } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { grey } from '@mui/material/colors';

const drawerWidth = 240;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
    });

    const closedMixin = (theme) => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});
const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
}));
const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        variants: [
        {
            props: ({ open }) => open,
            style: {
            ...openedMixin(theme),
            '& .MuiDrawer-paper': openedMixin(theme),
            },
        },
        {
            props: ({ open }) => !open,
            style: {
            ...closedMixin(theme),
            '& .MuiDrawer-paper': closedMixin(theme),
            },
        },
        ],
    }),
);
function SlideBar({open, handleDrawerClose}) {
    const theme = useTheme();
    const location = useLocation();
    const naviCate = useNavigate();
    // array 1
    const ArraySecation_1 = [
        {
            id: 1,
            text: "dashboard",
            icon: <HomeOutlined />,
            path: '/',
        },
        {
            id: 2,
            text: "mange team",
            icon: <PeopleOutlinedIcon />,
            path: '/team',
        },
        {
            id: 3,
            text: "contacts information",
            icon: <ContactsOutlinedIcon />,
            path: '/contacts',
        },
        {
            id: 4,
            text: "invoices balances",
            icon: <ReceiptOutlined />,
            path: '/invoices',
        },
    ]
    // array 2
    const ArraySecation_2 = [
        {
            id: 1,
            text: "profile form",
            icon: <PersonOutline />,
            path: '/form',
        },
        {
            id: 2,
            text: "calendar",
            icon: <CalendarTodayOutlined />,
            path: '/calendar',
        },
        {
            id: 3,
            text: "FAQ page",
            icon: <HelpOutlineOutlined />,
            path: '/faq',
        },
    ]
    // array 3
    const ArraySecation_3 = [
        {
            id: 1,
            text: "bar Chart",
            icon: <BarChartOutlined />,
            path: '/bar',
        },
        {
            id: 2,
            text: "pie chart",
            icon: <PieChartOutlineOutlined />,
            path: '/pie',
        },
        {
            id: 3,
            text: "line chart",
            icon: <TimelineOutlined />,
            path: '/line',
        },
        {
            id: 4,
            text: "geography chart",
            icon: <MapOutlined />,
            path: '/geography',
        },
    ]
    return (
        <div>
            <Drawer variant="permanent" open={open}>
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose}>
                        {theme.direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                    </IconButton>
                </DrawerHeader>

                <Divider />
                {/* img */}
                <Avatar sx={{width: open ? 88 : 50,height: open ? 88 : 50, mx: "auto", my: 1, border: theme.palette.mode === 'dark' ? '3px solid white' : '3px solid gray',transition: " .3s"}} alt="profile img" src={img} />
                <Typography align='center' sx={{fontSize: open ? 17 : 0, transition: ".3s"}}>abdo</Typography>
                <Typography align='center' sx={{fontSize: open ? 15 : 0, transition: " .3s", color: theme.palette.info.main}}>Admin</Typography>
                <Divider />
                {/* icones */}
                <List>
                {ArraySecation_1.map((item) => (
                    <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
                        <Tooltip title={open ? null : item.text} placement="bottom">
                            <ListItemButton
                                onClick={() => naviCate(item.path)}
                                sx={[
                                {
                                    minHeight: 48,
                                    px: 2.5,
                                    bgcolor: location.pathname === item.path ? theme.palette.mode === 'dark' ? grey[700] + '!important' : grey[300] : "transparent",
                                },
                                open
                                    ? {
                                        justifyContent: 'initial',
                                    }
                                    : {
                                        justifyContent: 'center',
                                    },
                                ]}
                                >
                                <ListItemIcon
                                    sx={[
                                        {
                                        minWidth: 0,
                                        justifyContent: 'center',
                                        },
                                        open
                                        ? {
                                            mr: 3,
                                            }
                                        : {
                                            mr: 'auto',
                                            },
                                    ]}
                                    >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    style={{textTransform: 'capitalize'}}
                                    primary={item.text}
                                    sx={[
                                        open
                                        ? {
                                            opacity: 1,
                                            }
                                        : {
                                            opacity: 0,
                                            },
                                    ]}
                                    />
                            </ListItemButton>
                        </Tooltip>
                    </ListItem>
                ))}
                </List>
                <Divider />
                <List>
                {ArraySecation_2.map((item) => (
                    <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
                        <Tooltip title={open ? null : item.text} placement="bottom">
                            <ListItemButton
                                onClick={() => naviCate(item.path)}
                                sx={[
                                {
                                    minHeight: 48,
                                    px: 2.5,
                                    bgcolor: location.pathname === item.path ? theme.palette.mode === 'dark' ? grey[700] + '!important' : grey[300] : "transparent",
                                },
                                open
                                    ? {
                                        justifyContent: 'initial',
                                    }
                                    : {
                                        justifyContent: 'center',
                                    },
                                ]}
                                >
                                <ListItemIcon
                                    sx={[
                                        {
                                        minWidth: 0,
                                        justifyContent: 'center',
                                        },
                                        open
                                        ? {
                                            mr: 3,
                                            }
                                        : {
                                            mr: 'auto',
                                            },
                                    ]}
                                    >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    style={{textTransform: 'capitalize'}}
                                    primary={item.text}
                                    sx={[
                                        open
                                        ? {
                                            opacity: 1,
                                            }
                                        : {
                                            opacity: 0,
                                            },
                                    ]}
                                    />
                            </ListItemButton>
                        </Tooltip>
                    </ListItem>
                ))}
                </List>
                <Divider />
                <List>
                {ArraySecation_3.map((item) => (
                    <ListItem key={item.text} disablePadding sx={{ display: 'block' }}>
                        <Tooltip title={open ? null : item.text} placement="bottom">
                            <ListItemButton
                                onClick={() => naviCate(item.path)}
                                sx={[
                                {
                                    minHeight: 48,
                                    px: 2.5,
                                    bgcolor: location.pathname === item.path ? theme.palette.mode === 'dark' ? grey[700] + '!important' : grey[300] : "transparent",
                                },
                                open
                                    ? {
                                        justifyContent: 'initial',
                                    }
                                    : {
                                        justifyContent: 'center',
                                    },
                                ]}
                                >
                                <ListItemIcon
                                    sx={[
                                        {
                                        minWidth: 0,
                                        justifyContent: 'center',
                                        },
                                        open
                                        ? {
                                            mr: 3,
                                            }
                                        : {
                                            mr: 'auto',
                                            },
                                    ]}
                                    >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    style={{textTransform: 'capitalize'}}
                                    primary={item.text}
                                    sx={[
                                        open
                                        ? {
                                            opacity: 1,
                                            }
                                        : {
                                            opacity: 0,
                                            },
                                    ]}
                                    />
                            </ListItemButton>
                        </Tooltip>
                    </ListItem>
                ))}
                </List>
            </Drawer>
        </div>
    )
}

export default SlideBar;
