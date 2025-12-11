import { Alert, Box, Button, MenuItem, Snackbar, TextField } from '@mui/material';
import { useForm } from "react-hook-form";
import { useState } from 'react';
import HeaderPage from '../../headerPage';

const regEx =
// eslint-disable-next-line no-useless-escape
/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const currencies = [
    {
        value: 'User',
        label: 'User',
    },
    {
        value: 'Admin',
        label: 'Admin',
    },
    {
        value: 'Manager',
        label: 'Manager',
    },
];
function Form() {
    const [openSnackBar, setOpenSnackBar] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()
    const onSubmit = () => {
        setOpenSnackBar(true);
        setTimeout(() => {
            setOpenSnackBar(false);
        }, 2000)
    }
    function handleClose(){
        setOpenSnackBar(false);
    }
    return (
        <div>
            <HeaderPage title="CREATE USER" subtitle="Create a New User Profile"/>
            <Box
                mt={3}
                component="form"
                sx={{ display: 'flex', flexDirection: 'column', gap: 3}}
                noValidate
                autoComplete="off"
                onSubmit={handleSubmit(onSubmit)}
                >
                <div style={{display: 'flex', gap: '15px'}}>
                    <TextField helperText= {errors.firstName ? 'this feild is required' : null} error={Boolean(errors.firstName)} {...register("firstName", {required: true, minLength: 3})} sx={{textTransform: 'capitalize', flex: 1}} label="first name" variant="filled" />
                    <TextField helperText= {errors.lastName ? 'this feild is required' : null} error={Boolean(errors.lastName)} {...register("lastName", {required: true, minLength: 3})} sx={{textTransform: 'capitalize', flex: 1}} label="last name" variant="filled" />
                </div>
                <TextField helperText= {errors.email ? 'please enter valied email' : null} error={Boolean(errors.email)} {...register("email", {required: true, pattern: regEx})} sx={{textTransform: 'capitalize'}} label="email" variant="filled" />
                <TextField helperText= {errors.phone ? 'please enter valied phone number' : null} error={Boolean(errors.phone)} {...register("phone", {required: true, pattern: /^\+?[1-9][0-9]{7,14}$/})} sx={{textTransform: 'capitalize'}} label="contact phone" variant="filled" />
                <TextField sx={{textTransform: 'capitalize'}} label="adress 1" variant="filled" />
                <TextField sx={{textTransform: 'capitalize'}} label="adress 2" variant="filled" />
                <TextField
                    variant="filled"
                    id="outlined-select-currency"
                    select
                    label="Role"
                    defaultValue="User"
                >
                    {currencies.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
                <Box sx={{textAlign: 'right'}}>
                    <Button type='submit' sx={{textTransform: 'capitalize'}} variant='contained'>create new user</Button>
                </Box>
            </Box>
            <Snackbar
                anchorOrigin={{vertical: "top" ,horizontal: 'right'}}
                onClose={handleClose}
                open={openSnackBar}
                autoHideDuration={3000}
                sx={{marginTop: '50px', zIndex: '1000'}}
            >
                <Alert onClose={handleClose} sx={{width: '100%'}} className="alert" variant="outlined" severity="info">Account Created Successfully</Alert>
            </Snackbar>
        </div>
    )
}

export default Form;
