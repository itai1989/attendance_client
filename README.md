# attendance_client – רישום נוכחות בעבודה

פרויקט Client למטלת סיום – React + Vite + MUI + React Query.

## מבנה (לפי שיטת הקורס)

```
src/
  vars.jsx              ← backURL, PageTitle
  theme_params.jsx
  LayOut/               ← AppLayout, Header, NavBar, Footer
  Routers/main_R.jsx    ← router + navItems
  _Features/
    HomePage/
    Attendance/
      apiAT.js          ← קריאות fetch לשרת (section AT)
      apiHookAT.js      ← React Query hooks
      CheckIn.jsx
      CheckOut.jsx
      ReportList.jsx
```

## הרצה

```bash
npm install
npm run dev
```

פתח: http://localhost:4387

דרוש שרת `attendance_server` על פורט 6127.
