import type { IBill, IStock } from '../types/bullion-types';

const API_URL = "http://127.0.0.1:5000";

export async function login(userName: string, password: string) {
    const result = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userName, password }),
    });

    if (result.status === 200) {
        return true;
    } else {
        return false;
    }
}

export async function fetchAllBills() {
    const result = await fetch(`${API_URL}/getAll`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    const data = await result.json();
    return data.data;
} 

export async function createNewBill(bill: IBill) {
    const result = await fetch(`${API_URL}/createNewBill`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bill),
    });

    if (result.status === 200) {
        return true;
    } else {
        return false;
    }
}

export async function searchByDateRange(fromDate: string, toDate: string) {
    const result = await fetch(`${API_URL}/searchByDateRange`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ fromDate, toDate }),
    });
    const data = await result.json();
    return data;
}

export async function searchByColumn(columnName: string, searchValue: string | number) {
    const result = await fetch(`${API_URL}/searchByColumn`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ columnName, searchValue }),
    });
    const data = await result.json();
    return data;
}

export async function deleteRowById(rowId: string) {
    const result = await fetch(`${API_URL}/deleteRowById/${rowId}`, {
        method: 'DELETE',
    });
    if (result.status === 200) {
        return true;
    } else {
        return false;
    }
}

export async function updateRowById(bill: IBill) {
    const result = await fetch(`${API_URL}/updateRowById`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bill),
    });
    if (result.status === 200) {
        return true;
    } else {
        return false;
    }
}

export async function fetchStockBalance() {
    const result = await fetch(`${API_URL}/getStockBalance`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    const data = await result.json();
    return data.data;
}

export async function fetchStockEntriesList() {
    const result = await fetch(`${API_URL}/getStockEntriesList`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    const data = await result.json();
    return data.data;
}

export async function addStock(stock: IStock) {
    const result = await fetch(`${API_URL}/addStock`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(stock),
    });

    if (result.status === 200) {
        return true;
    } else {
        return false;
    }
}

export async function deleteStockById(rowId: string) {
    const result = await fetch(`${API_URL}/deleteStockByRowId/${rowId}`, {
        method: 'DELETE',
    });
    if (result.status === 200) {
        return true;
    } else {
        return false;
    }
}
