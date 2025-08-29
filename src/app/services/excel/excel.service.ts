import { Injectable } from '@angular/core';
import * as FileSaver from "file-saver";
import * as ExcelJS from "exceljs";
​const EXCEL_TYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
const EXCEL_EXTENSION = ".xlsx";

@Injectable({
  providedIn: 'root'
})
export class ExcelService {

  constructor() { }

  sheet: any;
  uniqueHeaders: any;
​
  public async exportAsExcelFile(workbookData: any[], excelFileName: string) {
    const workbook = new ExcelJS.Workbook();
​
    workbookData.forEach(({ workSheet, rows }) => {
      this.sheet = workbook.addWorksheet(workSheet);
      this.uniqueHeaders = [
        ...new Set(
          rows.reduce((prev: any, next: {}) => [...prev, ...Object.keys(next)], [])
        )
      ];
      this.sheet.columns = this.uniqueHeaders.map((x: any) => ({ header: x, key: x }));
​
      rows.forEach((jsonRow: { [x: string]: any; }, i: number) => {
        let cellValues = { ...jsonRow };
​
        this.uniqueHeaders.forEach((header: string | number, j: any) => {
          if (Array.isArray(jsonRow[header])) {
            cellValues[header] = "";
          }
        });
        this.sheet.addRow(cellValues);
        this.uniqueHeaders.forEach((header: string | number, j: any) => {
          if (Array.isArray(jsonRow[header])) {
            const jsonDropdown = jsonRow[header];
            this.sheet.getCell(
              this.getSpreadSheetCellNumber(i + 1, j)
            ).dataValidation = {
              type: "list",
              formulae: [`"${jsonDropdown.join(",")}"`]
            };
          }
        });
      });
    });
​
    //  setting width of columns in excelsheet
    this.sheet.columns.forEach(function (column: { [x: string]: (arg0: { includeEmpty: boolean; }, arg1: (cell: any) => void) => void; width: any; }, i: any) {
      var maxLength = 0;
      column["eachCell"]({ includeEmpty: true }, function (cell) {
        var columnLength = cell.value ? cell.value.toString().length : 20;
        if (columnLength > maxLength) {
          maxLength = columnLength;
        }
      });
      column.width = maxLength < 20 ? 20 : maxLength;
    });
​
    const buffer = await workbook.xlsx.writeBuffer();
    this.saveAsExcelFile(buffer, excelFileName);
  }
​
  private getSpreadSheetCellNumber(row: number, column: any) {
    let result = "";
​
    // Get spreadsheet column letter
    let n = column;
    while (n >= 0) {
      result = String.fromCharCode((n % 26) + 65) + result;
      n = Math.floor(n / 26) - 1;
    }
​
    // Get spreadsheet row number
    result += `${row + 1}`;
​
    return result;
  }
​
  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], {
      type: EXCEL_TYPE
    });
    FileSaver.saveAs(
      data,
      fileName + "_export_" + new Date().getTime() + EXCEL_EXTENSION
    );
  }
}
