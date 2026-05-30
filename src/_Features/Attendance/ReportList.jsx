import React, {useState} from 'react';
import {
    Alert,
    Box,
    Button,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import {useGetReport} from "./apiHookAT.js";

const MONTHS = [
    {value: 1, label: 'ינואר'},
    {value: 2, label: 'פברואר'},
    {value: 3, label: 'מרץ'},
    {value: 4, label: 'אפריל'},
    {value: 5, label: 'מאי'},
    {value: 6, label: 'יוני'},
    {value: 7, label: 'יולי'},
    {value: 8, label: 'אוגוסט'},
    {value: 9, label: 'ספטמבר'},
    {value: 10, label: 'אוקטובר'},
    {value: 11, label: 'נובמבר'},
    {value: 12, label: 'דצמבר'},
];

function formatDateTime(dt) {
    if (!dt) return '—';
    return new Date(dt).toLocaleString('he-IL');
}

function ReportList() {
    const now = new Date();
    const [tz, setTz] = useState('');
    const [year, setYear] = useState(now.getFullYear());
    const [month, setMonth] = useState(now.getMonth() + 1);
    const [searchEnabled, setSearchEnabled] = useState(false);

    const {data: {list: reportArr} = {}, isLoading, isError, error, refetch} = useGetReport(
        tz, year, month, searchEnabled
    );

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchEnabled(true);
        if (searchEnabled) {
            refetch();
        }
    };

    return (
        <>
            <Typography variant="h2" sx={{textAlign: 'center', mt: 2}}>
                דוח נוכחות
            </Typography>

            <Box component="form" onSubmit={handleSearch} sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 2,
                maxWidth: 700,
                mx: 'auto',
                mb: 4,
                alignItems: 'flex-end',
            }}>
                <TextField
                    label="תעודת זהות"
                    value={tz}
                    onChange={(e) => {
                        setTz(e.target.value.replace(/\D/g, '').slice(0, 9));
                        setSearchEnabled(false);
                    }}
                    required
                    inputProps={{maxLength: 9, inputMode: 'numeric'}}
                    sx={{minWidth: 160}}
                />
                <TextField
                    select
                    label="חודש"
                    value={month}
                    onChange={(e) => {
                        setMonth(Number(e.target.value));
                        setSearchEnabled(false);
                    }}
                    sx={{minWidth: 140}}
                >
                    {MONTHS.map((m) => (
                        <MenuItem key={m.value} value={m.value}>{m.label}</MenuItem>
                    ))}
                </TextField>
                <TextField
                    label="שנה"
                    type="number"
                    value={year}
                    onChange={(e) => {
                        setYear(Number(e.target.value));
                        setSearchEnabled(false);
                    }}
                    inputProps={{min: 2020, max: 2030}}
                    sx={{minWidth: 100}}
                />
                <Button type="submit" variant="contained" disabled={tz.length !== 9}>
                    הצג דוח
                </Button>
            </Box>

            {searchEnabled && isLoading && (
                <Typography sx={{textAlign: 'center'}}>טוען...</Typography>
            )}
            {searchEnabled && isError && (
                <Alert severity="error">שגיאה: {error.message}</Alert>
            )}
            {searchEnabled && !isLoading && !isError && reportArr && reportArr.length === 0 && (
                <Alert severity="info">לא נמצאו רשומות לחודש זה</Alert>
            )}

            {searchEnabled && !isLoading && !isError && reportArr && reportArr.length > 0 && (
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>מזהה</TableCell>
                            <TableCell>תעודת זהות</TableCell>
                            <TableCell>שעת כניסה</TableCell>
                            <TableCell>שעת יציאה</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {reportArr.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>{item.id}</TableCell>
                                <TableCell>{item.employee_tz}</TableCell>
                                <TableCell>{formatDateTime(item.check_in)}</TableCell>
                                <TableCell>{formatDateTime(item.check_out)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
        </>
    );
}

export default ReportList;
