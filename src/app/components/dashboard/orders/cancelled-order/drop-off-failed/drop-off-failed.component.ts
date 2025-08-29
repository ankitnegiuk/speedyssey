import { SelectionModel } from '@angular/cdk/collections';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { DpDashboard2Component } from 'src/app/components/Dp-status/dp-dashboard2/dp-dashboard2.component';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { DpInfoComponent } from '../../../delivery-Partner/dp-info/dp-info.component';

@Component({
  selector: 'app-drop-off-failed',
  templateUrl: './drop-off-failed.component.html',
  styleUrls: ['./drop-off-failed.component.scss']
})
export class DropOffFailedComponent implements OnInit {
  btnType: number = 2
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @Output() filterEvent = new EventEmitter<any>();
  @Input() item: any

  data: any
  loading: any = false
  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"
  filterData: any = {}
  displayedColumns: string[] = ['deliveryPartner', 'orderbatchNumber', 'orderNumber', 'pickUpTime', 'pickUpStreetAddress', 'houseNumber', 'unitNumber', 'city',
    'postalCode', 'provience', 'name', 'phoneNumber', 'senderEmail', 'itemName', 'actualPickupTime', 'actualDeliveryTime'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);
  imageUrl: any = environment.imageUrl

  // filters 
  searchValue: any

  constructor(
    private datePipe: DatePipe,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService) { }

  ngOnInit() {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    this.getOrders()

    this.selectOptions(2)

  }



  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }
  DpInfo(id: any, orderId: any) {
    this.router.navigate([`/dpstatus/dpdashboard/3/${id._id}/${orderId}`])
  }
  track(e: any) {
    this.dialog.open(DpDashboard2Component, {
      height: '90vh',
      width: '80vw',
      data: {
        id: e
      }

    })
  }

  getOrders() {
    let data = {
      status: 3
    }
    this.service.getRequest(ApiUrl.failedOrder).subscribe((res: any) => {
      this.data = res.data
      if (res) {
        this.loading = true
      }
      this.dataSource.data = res.data

      if (Object.keys(this.item).length) {
        console.log("data recieved from another component")
        console.log(this.item)

        if (this.item.type) {
          this.filter(this.item.type);
        }

        if (this.item.date) {
          this.dateSearchFilter(this.item.date)
        }

        if (this.item.search) {
          this.searchValue = this.item.search;
          this.applyFilter()
        }

        this.applyFilter();
      }
      this.spinner.hide()
    })


  }


  createForm() {
    this.router.navigate(['subadminform'])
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
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }


  ngModelDate: any
  public changeDate(val: any): void {
    this.ngModelDate = this.datePipe.transform(val, 'MM-dd-yyyy');
    var a = {
      date: this.datePipe.transform(val, 'yyyy-MM-dd'),
      status: 3
    }

    this.spinner.show()
    let date = this.datePipe.transform(val, 'yyyy-MM-dd')
    this.dataSource.data = this.data.filter((a: any) => String(a.createdAt.slice(0, 10)) == String(date))
    this.spinner.hide()

  }

  sort1: any = 1

  selectOptions(index: any) {
    if (index == 1) {
      if (this.sort1 == 1) {
        this.sort1 = 0
      } else {
        this.sort1 = 1
      }
    }
    else if (index == 2) {
      if (this.sort1 == 2) {

        this.sort1 = 0
      } else {
        this.sort1 = 2
      }
    }
  }

  createdAtt(e: any) {
    return this.datePipe.transform(e.slice(0, 10), 'dd.MM.YYYY')
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  resetDateFilter() {
    this.dateRange = '';
    this.applyFilter();

    // sending to another component
    this.filterData.date = '';
    this.filterEvent.emit(this.filterData);

  }



  applyFilter() {


    // sending to another component
    this.filterData.search = this.searchValue;
    this.filterEvent.emit(this.filterData)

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
        if (this.filterKey == 1 && x.city.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 2 && x.province.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && x.orderNo.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 4 && x.orderId.batchOrderNo.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 5 && x.deliveryPartnerId.name.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 6 && x.postalCode.trim().toLowerCase().indexOf(searchValue) == -1) return false



      } else if (this.searchValue) {
        // console.log(this.data)
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.firstName.trim().toLowerCase().indexOf(searchValue) == -1 &&
          // x.lastName.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.enterStreetAddress.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.province.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.orderId.pickUp.itemName.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.recieverEmail.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.city.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.orderId.batchOrderNo.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.postalCode.toLowerCase().toString().trim().indexOf(searchValue) == -1 &&
          parseInt(x.phone).toString().trim().indexOf(searchValue) == -1 &&
          x.orderNo.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.deliveryPartnerId.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.orderId.batchOrderNo.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.deliveryPartnerId.name.trim().toLowerCase().indexOf(searchValue) == -1) return false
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
    this.applyFilter()

    // sending to another component
    this.filterData.type = val;
    this.filterEvent.emit(this.filterData)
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

    // sending to another component
    this.filterData.date = daterange;
    this.filterEvent.emit(this.filterData);

  }




}
