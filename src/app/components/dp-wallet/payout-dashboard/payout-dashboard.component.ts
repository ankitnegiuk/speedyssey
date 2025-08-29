import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { BankInfoComponent } from './bank-info/bank-info.component';
import { TransactionHistoryComponent } from './transaction-history/transaction-history.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
@Component({
  selector: 'app-payout-dashboard',
  templateUrl: './payout-dashboard.component.html',
  styleUrls: ['./payout-dashboard.component.scss']
})
export class PayoutDashboardComponent implements OnInit {
  btnType: number = 1
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;

  dpBankInfo: any = []
  dpId: any
  imageUrl: any = environment.imageUrl
  loading: any = false

  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"

  data: any = []

  displayedColumns: string[] = ['select', 'amount', 'dateFrom', 'dateTo', 'status'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.spinner.show()
    this.dpId = this.route.snapshot.paramMap.get("id");
    this.getdpInfoById()
    this.walletHistory()
  }


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }


  getdpInfoById() {
    this.service.getRequest(ApiUrl.dpInfo + this.dpId).subscribe((res: any) => {
      this.dpBankInfo = res.data
      this.loading = true

      this.spinner.hide()
    })
  }

  walletHistory() {
    this.service.getRequest(ApiUrl.getdpAppeal + this.dpId).subscribe((res: any) => {
      this.data = res.data
      this.dataSource.data = res.data

      this.spinner.hide()
    })

  }




  searchClose(e: any) {
    this.dataSource.filter = e.target.value.trim().toLowerCase();
    this.data = this.dataSource.filteredData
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
    this.myColorVaraible2 = "white"
    this.myColorVaraible1 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });


  }

  oldToNew() {
    this.myColorVaraible1 = "white"
    this.myColorVaraible2 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });
  }

  serchVal: any
  filter1: any = false

  applyFilter(e: any) {

    this.serchVal = e.target.value

    if (this.filter1) {
      this.dataSource.filter = e.target.value.trim().toLowerCase();
      this.data = this.dataSource.filteredData
    } else {
      this.dataSource.filter = e.target.value.trim().toLowerCase();
      this.data = this.dataSource.filteredData
      if (this.dataSource.paginator) {
        this.dataSource.paginator.firstPage();
      }
    }
  }




  goPaymentAppeal() {
    this.router.navigate(['payoutdetail'])
  }

  changeTab(index: any) {
    this.btnType = index
  }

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
    console.log(this.selection.selected)
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  goback() {
    this.router.navigate(['/dpWallet/driverwallet'])
  }


  bankInfo() {
    this.dialog.open(BankInfoComponent, {
      data: this.dpBankInfo,
      height: '90vh',
      width: '70vh',
      autoFocus: false
    })
  }

  transactionHistory(e: any) {
    this.dialog.open(TransactionHistoryComponent, {
      height: '90vh',
      width: '80vh',
      autoFocus: false,
      data: e
    })
  }

}

