import React from "react";
import {createBrowserRouter} from "react-router";
import HomePage from "../_Features/HomePage/HomePage.jsx";
import AppLayout from "../LayOut/AppLayout.jsx";
import CheckIn from "../_Features/Attendance/CheckIn.jsx";
import CheckOut from "../_Features/Attendance/CheckOut.jsx";
import ReportList from "../_Features/Attendance/ReportList.jsx";

const router = createBrowserRouter([
    {
        element: <AppLayout />,
        children: [
            {path: "/", element: <HomePage />},
            {path: "/CheckIn", element: <CheckIn />},
            {path: "/CheckOut", element: <CheckOut />},
            {path: "/Report", element: <ReportList />},
        ]
    },
]);

import HomeIcon from '@mui/icons-material/Home';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import AssessmentIcon from '@mui/icons-material/Assessment';

export const navItems = [
    {path: "/", name: "ראשי", icon: <HomeIcon />},
    {path: "/CheckIn", name: "כניסה", icon: <LoginIcon />},
    {path: "/CheckOut", name: "יציאה", icon: <LogoutIcon />},
    {path: "/Report", name: "דוח נוכחות", icon: <AssessmentIcon />},
];

export default router;
