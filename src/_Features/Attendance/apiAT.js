import {backURL} from "../../vars.jsx";
const section = "AT";

async function parseResponse(response) {
    const text = await response.text();
    let data = {};
    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            throw new Error('תגובת שרת לא תקינה');
        }
    }
    if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }
    return data;
}

async function CheckIn(formData) {
    let url = `${backURL}/${section}/CheckIn`;
    console.log(url);
    const strToSend = JSON.stringify(formData);
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: strToSend,
        credentials: 'include'
    });

    return parseResponse(response);
}

async function CheckOut(formData) {
    let url = `${backURL}/${section}/CheckOut`;
    console.log(url);
    const strToSend = JSON.stringify(formData);
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: strToSend,
        credentials: 'include'
    });

    return parseResponse(response);
}

async function GetReport(tz, year, month) {
    let url = `${backURL}/${section}/Report?tz=${tz}&year=${year}&month=${month}`;
    console.log(url);
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'accept': 'application/json',
        },
        credentials: 'include'
    });

    return parseResponse(response);
}

export {
    CheckIn,
    CheckOut,
    GetReport,
};
