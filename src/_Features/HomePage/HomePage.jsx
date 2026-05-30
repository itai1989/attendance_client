import React from 'react';
import {Box, Typography} from "@mui/material";
import {PageTitle} from "../../vars.jsx";

function HomePage() {
    return (
        <Box sx={{textAlign: 'center', mt: 4}}>
            <Typography variant="h3" gutterBottom>
                {PageTitle}
            </Typography>
            <Typography variant="body1" color="text.secondary">
                מערכת לרישום כניסה ויציאה של עובדים לפי תעודת זהות בלבד.
            </Typography>
        </Box>
    );
}

export default HomePage;
