import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { CalenderComponent } from './calender/calender.component';
import { MatDialog } from '@angular/material/dialog';
import { PasswordProtectDialogComponent } from '../../pricing/password-protect-dialog/password-protect-dialog.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { ExcelService } from 'src/app/services/excel/excel.service';
import { ngxCsv } from 'ngx-csv/ngx-csv';

@Component({
  selector: 'app-driver-wallet',
  templateUrl: './driver-wallet.component.html',
  styleUrls: ['./driver-wallet.component.scss']
})

export class DriverWalletComponent implements OnInit {

  btnType: number = 1
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  data: any = []

  disable: boolean = true

  imageUrl: any = environment.imageUrl


  loading: any = false

  displayedColumns: string[] = ['select', 'image', 'name', 'dpNumber', 'dpWalletNumber', 'amount', 'completedDeliveries', 'bonus', 'status'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  // filters 
  searchValue: any

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private excelService: ExcelService
  ) { }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    this.selectOptions(1)
    this.getDpWallet()
    console.log(this.disable)
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    //console.log('df')
  }


  addBonus(e: any, id: any) {
    this.spinner.show()
    let data = {
      bonuse: parseInt(e.target.value)
    }

    this.service.putRequest(ApiUrl.addBonus + id, data).subscribe((res: any) => {
      console.log(res)
      this.disable = true;
      this.toastr.success(res.message)
      this.getDpWallet()
    })
  }




  changeTab(index: any) {
    this.btnType = index
  }




  selectedPayoutId: any[] = [];
  abc: any;
  isAllSelected() {


    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {

    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  payoutDashboardPage(id: any) {
    this.router.navigate([`/dpWallet/payoutdashboard/${id}`])
  }

  openCalender() {
    this.dialog.open(CalenderComponent, {
      // height: '320px',
      width: '400px',
      autoFocus: false
    });
  }

  openDialog() {
    let dialogRef = this.dialog.open(PasswordProtectDialogComponent, {

      data: "",
      autoFocus: false
    })

    dialogRef.afterClosed().subscribe(result => {
      this.disable = result;
      console.log(this.disable)
      if (result.index == 1) {
        this.disable = false;
      }
    });


  }


  getDpWallet() {

    this.service.getRequest(ApiUrl.getdpwallet).subscribe((res: any) => {
      console.log(res.data)
      this.data = res.data
      this.dataSource.data = res.data
      this.loading = true
      this.spinner.hide()
    })

  }

  // date range picker
  dateRange: any;
  dateSearchData: any = [];
  dateFilter: boolean = false;
  startDate: any;
  endDate: any;

  dateSearchFilter(daterange: any) {
    this.dateRange = daterange
    console.log(this.dateRange)
    if (this.dateRange && this.dateRange.length) {
      var start = this.dateRange[0];
      var e = new Date(this.dateRange[1]).setHours(23, 59, 59);
      var end = new Date(e);
      this.startDate = start;
      this.endDate = end;
    }
  }

  resetDateFilter() {
    this.dateRange = '';
  }




  cancelPayout() {
    let a: any[] = []

    this.selection.selected.forEach(s => a.push(s._id))
    var b;

    console.log(this.startDate)
    console.log(this.endDate)
    if (this.startDate && this.endDate) {

      var date = new Date(this.startDate).getDate();
      var month = new Date(this.startDate).getMonth() + 1;
      var year = new Date(this.startDate).getFullYear();
      var m;
      var d;
      if (month.toString().length == 1) {
        m = "0" + month
      } else {
        m = month
      }
      if (date.toString().length == 1) {
        d = "0" + date
      } else {
        d = date
      }

      var firstDate = year + '-' + m + '-' + d
      console.log(firstDate)

      var date1 = new Date(this.endDate).getDate();
      var month1 = new Date(this.endDate).getMonth() + 1;
      var year1 = new Date(this.endDate).getFullYear();
      var m1;
      var d1;
      if (month1.toString().length == 1) {
        m1 = "0" + month1
      } else {
        m1 = month1
      }
      if (date1.toString().length == 1) {
        d1 = "0" + date1
      } else {
        d1 = date1
      }

      var secondDate = year1 + '-' + m1 + '-' + d1
      console.log(secondDate)
      b = {
        firstDate: firstDate,
        secondDate: secondDate,
        id: a
      }
    } else {
      b = {
        id: a
      }
    }

    console.log(a)

    if (a.length == 0) {
      this.toastr.error("Please select any delivery partner");
    }


    if (a.length > 0) {
      this.spinner.show();
      this.service.postRequest(ApiUrl.cancelpayout, b).subscribe({
        next: (res: any) => {
          console.log(res);
          this.toastr.success(res.message);
          this.getDpWallet();
          this.spinner.hide();
        }, error: (err: any) => {
          console.log(err);
          this.spinner.hide();
        }
      })
    }

  }

  sendPayout() {
    let a: any[] = []
    // this.selection.selected.forEach(s => a.push({ id: s._id }));
    this.selection.selected.forEach(s => a.push(s._id));
    console.log(a)

    var b;

    console.log(this.startDate)
    console.log(this.endDate)
    if (this.startDate && this.endDate) {

      var date = new Date(this.startDate).getDate();
      var month = new Date(this.startDate).getMonth() + 1;
      var year = new Date(this.startDate).getFullYear();
      var m;
      var d;
      if (month.toString().length == 1) {
        m = "0" + month
      } else {
        m = month
      }
      if (date.toString().length == 1) {
        d = "0" + date
      } else {
        d = date
      }

      var firstDate = year + '-' + m + '-' + d
      console.log(firstDate)

      var date1 = new Date(this.endDate).getDate();
      var month1 = new Date(this.endDate).getMonth() + 1;
      var year1 = new Date(this.endDate).getFullYear();
      var m1;
      var d1;
      if (month1.toString().length == 1) {
        m1 = "0" + month1
      } else {
        m1 = month1
      }
      if (date1.toString().length == 1) {
        d1 = "0" + date1
      } else {
        d1 = date1
      }

      var secondDate = year1 + '-' + m1 + '-' + d1
      console.log(secondDate)
      b = {
        firstDate: firstDate,
        secondDate: secondDate,
        id: a
      }
    } else {
      b = {
        id: a
      }
    }

    if (a.length == 0) {
      this.toastr.error("Please select any delivery partner");
    }

    if (a.length > 0) {
      this.spinner.show();
      this.service.postRequest(ApiUrl.sendPayout, b).subscribe({
        next: (res: any) => {
          console.log(res);
          this.toastr.success(res.message);
          this.getDpWallet();
          this.spinner.hide();
        }, error: (err: any) => {
          console.log(err)
          this.spinner.hide();
        }
      })
    }

  }

  sort1: any = 1


  selectOptions(index: any) {
    if (index == 1) {
      this.newToOld()
      if (this.sort1 == 1) {
        this.sort1 = 0
      } else {
        this.sort1 = 1
      }
    }
    else if (index == 2) {
      this.oldToNew()
      if (this.sort1 == 2) {

        this.sort1 = 0
      } else {
        this.sort1 = 2
      }
    }
  }


  newToOld() {

    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });

  }

  oldToNew() {

    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {

    this.dataSource.data = this.data.filter((x: any) => {

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (this.filterKey == 1 && x.name.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && x.email.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 2 && x.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 4 && x.payoutSend.trim().toLowerCase().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.email?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.payoutSend.trim().toLowerCase().indexOf(searchValue) == -1) return false

      }

      return true
    })
  }

  // filter function
  filterKey: any;
  name: any

  filter(val: any) {
    console.log(val);
    this.name = val;
    this.filterKey = val;
    this.applyFilter();
  }


  // ********************************************


  //excel button click functionality
  exportExcel() {
    import("xlsx").then(xlsx => {
      const worksheet = xlsx.utils.json_to_sheet(this.data); // Sale Data
      const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
      const excelBuffer: any = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
      this.saveAsExcelFile(excelBuffer, "sales");
    });
  }
  saveAsExcelFile(buffer: any, fileName: string): void {
    import("file-saver").then(FileSaver => {
      let EXCEL_TYPE =
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
      let EXCEL_EXTENSION = ".xlsx";
      const data: Blob = new Blob([buffer], {
        type: EXCEL_TYPE
      });
      FileSaver.saveAs(
        data,
        fileName + "_export_" + new Date().getTime() + EXCEL_EXTENSION
      );
    });
  }




  // ********************************************

  // download dp wallet csv excel file 
  downloadCSV(): void {
    console.log('true')
    var data: any[] = [];
    var excelData = this.data.filter((x: any) => {
      console.log(x)
      var a = {
        "Name": x.name,
        "Email": x.email,
        "DP Number": x.dpNumber,
        "DP Wallet Number": x.walletNumber,
        "Amount": x.amount,
        "Completed Deliveries": x.completedDelivery
      }
      data.push(a);
    })
    console.log(data)
    var options = {
      fieldSeparator: ',',
      quoteStrings: '"',
      decimalseparator: '.',
      showLabels: false,
      showTitle: false,
      // title: 'Dp wallet List',
      useBom: true,
      headers: ["Name", "Email", "DP Number", "DP Wallet Number", "Amount", "Completed Deliveries"]
    };

    new ngxCsv(data, 'Dp wallet List', options);
  }

}
