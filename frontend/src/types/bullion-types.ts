export interface IBill {
    sNo?: number;
    id: string;
    billNo: number;
    billDate: string;
    customerName: string;
    gstNo: string;
    address: string;
    itemName: string;
    weight: number;
    unitPrice: number;
    amount: number;
    sgstp: number;
    cgstp: number;
    igstp: number;
    tcsp: number;
    cgstAmt: number;
    sgstAmt: number;
    igstAmt: number;
    tcsAmt: number;
    totalBill: number;
    panNo: string;
    transactionType: string;
}

export interface IDownloadColumns {
    key: string;
    header: string;
    width: number;
}

export interface INotification {
    message: string;
    isSuccess: boolean;
}

export interface IStock {
    id: string;
    billNo: string;
    metalType: string;
    billDate: string;
    weight: number;
    gramRate: number;
}

export interface IStockBalance {
    metalType: string;
    balance: number;
}
