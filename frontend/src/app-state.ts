import type { IBill, IStockBalance } from "./types/bullion-types";

export default class AppState {
    public _selectedBill: IBill | null = null;
    public _printBill: IBill | null = null;
    public _selectedTheme = {
        background: "#192A51",
        color: "#92b197",
        primaryColor: "#967AA1"
    }
    public _height = 0;
    public _selectedDate = '';
    public _stockBalance: IStockBalance[] = [];

    public get selectedBill(): IBill | null {
        return this._selectedBill;
    }

    public set selectedBill(bill: IBill | null) {
        this._selectedBill = bill;
    }

    public get selectedTheme() {
        return this._selectedTheme;
    }

    public set selectedTheme(theme: any) {
        this._selectedTheme = theme;
    }

    public get height() {
        return this._height;
    }

    public set height(height: number) {
        this._height = height;
    }

    public get printBill() {
        return this._printBill;
    }

    public set printBill(bill: IBill | null) {
        this._printBill = bill;
    }

    public get selectedDate() {
        return this._selectedDate;
    }

    public set selectedDate(date: string) {
        this._selectedDate = date;
    }

    public get stockBalance(): IStockBalance[] {
        return this._stockBalance;
    }

    public set stockBalance(balance: IStockBalance[]) {
        this._stockBalance = balance;
    }

    public updateStockBalance(metalType: string, balance: number) {
        const existingStock = this._stockBalance.find(stock => stock.metalType === metalType);
        if (existingStock) {
            existingStock.balance = balance;
        } else {
            this._stockBalance.push({ metalType, balance });
        }
    }
}
