import React, {useState} from 'react';
import {Alert, Box, Button, TextField, Typography} from "@mui/material";
import {useCheckIn} from "./apiHookAT.js";

function CheckIn() {
    const {isCheckingIn, checkIn, isSuccess, isError, error, reset} = useCheckIn();
    const [formData, setFormData] = useState({
        tz: '',
    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        reset();
        setFormData(prevData => ({
            ...prevData,
            [name]: value.replace(/\D/g, '').slice(0, 9),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        reset();
        console.log(formData, "formData");
        checkIn(formData, {
            onSuccess: () => setFormData({tz: ''}),
        });
    };

    return (
        <>
            <Typography variant="h2" sx={{textAlign: 'center', mt: 2}}>
                רישום כניסה
            </Typography>

            {isSuccess && !isError && <Alert severity="success" sx={{mb: 2}}>כניסה נרשמה בהצלחה</Alert>}
            {isError && <Alert severity="error" sx={{mb: 2}}>{error.message}</Alert>}

            <form onSubmit={handleSubmit}>
                <Box sx={{display: 'flex', flexDirection: 'column', gap: 2, maxWidth: 400, mx: 'auto'}}>
                    <TextField
                        name="tz"
                        label="תעודת זהות"
                        value={formData.tz}
                        onChange={handleChange}
                        fullWidth
                        required
                        inputProps={{maxLength: 9, inputMode: 'numeric'}}
                    />
                </Box>
                <Box sx={{textAlign: 'center', mt: 2}}>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={isCheckingIn || formData.tz.length !== 9}
                    >
                        רשום כניסה
                    </Button>
                </Box>
            </form>
        </>
    );
}

export default CheckIn;
