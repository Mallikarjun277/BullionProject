import * as ExcelJS from 'exceljs';
import {saveAs} from 'file-saver';
import type {IDownloadColumns, IBill, IStock} from '../types/bullion-types';

export async function exportTableToExcel(rows: IBill[] | IStock[], name: string, downloadColumns: IDownloadColumns[], sheetName: string) {
    // use exceljs to create an excel file
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(sheetName);
    worksheet.columns = downloadColumns;
    // apply auto filter
    worksheet.autoFilter = `A1:${String.fromCharCode(65 + downloadColumns.length - 1)}1`;
    // make headers bold
    worksheet.getRow(1).font = {bold: true};
  
    if (!rows) {
      return;
    }
  
    rows.forEach((row) => {
      // extract the cell values from row object for each column into an array
      const rowValues = downloadColumns.map((column) => row[column.key as keyof IBill]);
      worksheet.addRow(rowValues);
    });
  
    // Generate a data URL for the workbook
    // Write to buffer
    const buffer = await workbook.xlsx.writeBuffer();
  
    // Create a Blob from the buffer and trigger download using FileSaver
    const blob = new Blob([buffer], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    const timeStamp = new Date().getTime();
    saveAs(blob, `${name}_${timeStamp}.xlsx`);
  }
