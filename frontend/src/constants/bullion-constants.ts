import type {IBill} from '../types/bullion-types'

export const BILL_DEFAULT_VALUES = {
    SGSTP: 1.5,
    CGSTP: 1.5,
    IGSTP: 0,
    TCSP: 0,
};

export const AUDIT_GRID_COLUMNS = [
    {
        columnName: 'B. No.',
        columnKey: 'billNo',
    },
    {
        columnName: 'Bill Date',
        columnKey: 'billDate',
    },
    {
        columnName: 'Customer Name',
        columnKey: 'customerName',
    },
    {
        columnName: 'Item Name',
        columnKey: 'itemName',
    },
    {
        columnName: 'Weight',
        columnKey: 'weight',
    },
    {
        columnName: 'Net Value',
        columnKey: 'amount',
    },
    {
        columnName: 'SGST Amt',
        columnKey: 'sgstAmt',
    },
    {
        columnName: 'CGST Amt',
        columnKey: 'cgstAmt',
    },
    {
        columnName: 'IGST Amt',
        columnKey: 'igstAmt',
    },
    {
        columnName: 'Total Amount',
        columnKey: 'totalBill',
    },
];

export const DOWNLOAD_COLUMNS_SEARCH = [
    {key: 'sNo', header: 'S. No.', width: 5},
    {key: 'billNo', header: 'Bill No.', width: 10},
    {key: 'billDate', header: 'Bill Date', width: 15},
    {key: 'customerName', header: 'Customer Name', width: 25},
    {key: 'gstNo', header: 'GST No.', width: 20},
    {key: 'panNo', header: 'PAN No.', width: 20},
    {key: 'itemName', header: 'Item Name', width: 15},
    {key: 'weight', header: 'No. Of Grams', width: 10},
    {key: 'unitPrice', header: 'Gram Rate', width: 10},
    {key: 'amount', header: 'Amount', width: 15},
    {key: 'cgstp', header: 'CGSTP', width: 10},
    {key: 'sgstp', header: 'SGSTP', width: 10},
    {key: 'igstp', header: 'IGSTP', width: 10},
    {key: 'tcsp', header: 'TCSP', width: 10},
    {key: 'cgstAmt', header: 'CGST Amt', width: 15},
    {key: 'sgstAmt', header: 'SGST Amt', width: 15},
    {key: 'igstAmt', header: 'IGST Amt', width: 15},
    {key: 'tcsAmt', header: 'TCS Amt', width: 15},
    {key: 'totalBill', header: 'Total Amount', width: 15},
    {key: 'transactionType', header: 'Transaction Type', width: 20},
    {key: 'address', header: 'Address', width: 80},
];

export const DOWNLOAD_COLUMNS_AUDIT = [
    {key: 'sNo', header: 'S. No.', width: 5},
    {key: 'billNo', header: 'Bill No.', width: 10},
    {key: 'billDate', header: 'Bill Date', width: 15},
    {key: 'customerName', header: 'Customer Name', width: 25},
    {key: 'itemName', header: 'Item Name', width: 15},
    {key: 'weight', header: 'Weight', width: 10},
    {key: 'amount', header: 'Net Value', width: 15},
    {key: 'cgstAmt', header: 'CGST Amt', width: 15},
    {key: 'sgstAmt', header: 'SGST Amt', width: 15},
    {key: 'igstAmt', header: 'IGST Amt', width: 15},
    {key: 'totalBill', header: 'Total Amount', width: 15},
];

export const DOWNLOAD_COLUMNS_STOCK = [
    {key: 'sNo', header: 'S. No.', width: 5},
    {key: 'billNo', header: 'Bill No.', width: 10},
    {key: 'billDate', header: 'Bill Date', width: 15},
    {key: 'metalType', header: 'Item Name', width: 15},
    {key: 'weight', header: 'Weight', width: 10},
    {key: 'gramRate', header: 'Gram Rate', width: 15},
];

export const THEMES = [
    {
        background: "#1A1A2E",
        color: "#92b197",
        primaryColor: "#0F3460"
    },
    {
        background: "#461220",
        color: "#92b197",
        primaryColor: "#E94560"
    },
    {
        background: "#192A51",
        color: "#92b197",
        primaryColor: "#967AA1"
    },
    {
        background: "#231F20",
        color: "#92b197",
        primaryColor: "#BB4430"
    }
];

export const DEFAULT_BILL: IBill = {
    id: '',
    billNo: 0,
    billDate: '',
    customerName: '',
    gstNo: '',
    panNo: '',
    transactionType: 'RTGS',
    address: '',
    itemName: '',
    weight: 0,
    unitPrice: 0,
    amount: 0,
    cgstp: BILL_DEFAULT_VALUES.CGSTP,
    sgstp: BILL_DEFAULT_VALUES.SGSTP,
    igstp: BILL_DEFAULT_VALUES.IGSTP,
    tcsp: BILL_DEFAULT_VALUES.TCSP,
    cgstAmt: 0,
    sgstAmt: 0,
    igstAmt: 0,
    tcsAmt: 0,
    totalBill: 0
}

export const HSN_VALUES: Record<string, string>  = {
    'GOLD 999': '7108',
    'SILVER 999': '7106',  
};
