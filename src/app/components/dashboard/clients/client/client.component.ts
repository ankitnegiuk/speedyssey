import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { MatDialog } from '@angular/material/dialog';
import { SuspendDialogComponent } from '../suspend-dialog/suspend-dialog.component';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.scss']
})
export class ClientComponent implements OnInit {

  dataSource = new MatTableDataSource<any>([]);

  displayedColumns: string[] = ['name', 'customerNo', 'registrationDate', 'lastTransactionDate', 'completedOrder', 'action'];
  @ViewChild(MatPaginator) private paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private dialog: MatDialog) { }

  data: any = []
  activelength: any = 0
  inActivelength: any = 0

  imageUrl = environment.imageUrl


  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"
  loading: any = false

  filterValue: any

  clientType: number = 1

  // filters 
  searchValue: any

  ngOnInit(): void {

    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.route.params.subscribe(param => {
      if (param.index == '2') {
        this.changeTab(0)
      } else {
        this.changeTab(1)
      }
      // this.changeTab(1)
    })
    this.spinner.show()
    this.selectOptions(2)
  }

  changeTab(index: number) {
    let ind: any
    // reset search, filters & date filter
    this.searchValue = '';
    this.dateRange = '';
    this.name = 0;
    this.filterKey = 0;

    if (index == 1) {
      ind = 1
    } else {
      ind = 2
    }
    this.router.navigate([`/dashboard/ordercomponent/2/1/${ind}`])

    this.spinner.show()
    this.clientType = index
    var data = {
      status: index
    }
    this.service.postRequest(ApiUrl.allClients, data).subscribe((res: any) => {
      this.activelength = res.activeClient
      this.inActivelength = res.inActiveClient
      this.data = res.data
      this.dataSource.data = res.data
      this.spinner.hide()
      if (res) {
        this.loading = true
      }
    })

    // console.log(this.data)
  }

  goback() {
    this.router.navigate(['/dashboard'])
  }



  selection = new SelectionModel<any>(true, []);

  userProfile(id: any) {
    this.router.navigate([`/dashboard/userProfile/${id}`])
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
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

  applyFilter() {

    // sending to another component


    this.dataSource.data = this.data.filter((x: any) => {

      // date check
      if (this.dateRange && this.dateRange.length) {
        var start = this.dateRange[0];
        var e = new Date(this.dateRange[1]).setHours(23, 59, 59);
        var end = new Date(e);
        this.startDate = start;
        this.endDate = end;
        if (new Date(x.createdAt) >= this.startDate && new Date(x.createdAt) <= this.endDate) { } else return false
      }

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (this.filterKey == 1 && x.name.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 2 && x.customerNo.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && parseInt(x.completedOrders).toString().trim().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.customerNo?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          parseInt(x.completedOrders).toString().trim().indexOf(searchValue) == -1 &&
          x.createdAt.trim().toLowerCase().indexOf(searchValue) == -1) return false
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

  // date range picker
  dateRange: any;
  dateSearchData: any = [];
  dateFilter: boolean = false;
  startDate: any;
  endDate: any;

  dateSearchFilter(daterange: any) {
    this.dateRange = daterange
    console.log(this.dateRange)
    this.applyFilter()

  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  resetDateFilter() {
    this.dateRange = '';
    this.applyFilter();

  }

  suspend(id: any, type: any) {
    var obj = {
      "customerId": id,
      "status": type
    }

    var dialogData = {
      type: type
    }
    this.dialog.open(SuspendDialogComponent, {
      height: '320px',
      width: '400px',
      data: dialogData
    }).afterClosed().subscribe((ress: any) => {
      if (ress == 'ok') {
        this.service.postRequest(ApiUrl.suspendCustomer, obj).subscribe({
          next: (res: any) => {
            console.log(res);
            this.toastr.success(res.message)
            setTimeout(() => {
              this.ngOnInit();
            }, 1000);
          },
          error: (err: any) => {
            console.log(err)
          }
        })

      }

    })



  }


  suspendDialog() {


    var dialogData = {
      name: 'Are you sure you want to reject delivery partner ?'
    }
    this.dialog.open(SuspendDialogComponent, {
      height: '320px',
      width: '400px',
      data: dialogData
    }).afterClosed().subscribe((ress: any) => {
      if (ress == 'ok') {


      }

    })



  }

}
