import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import { DpInfoComponent } from '../../../delivery-Partner/dp-info/dp-info.component';
import { DpDashboard2Component } from 'src/app/components/Dp-status/dp-dashboard2/dp-dashboard2.component';
import { DateRange } from '@angular/material/datepicker';

@Component({
  selector: 'app-order-pickupdetails',
  templateUrl: './order-pickupdetails.component.html',
  styleUrls: ['./order-pickupdetails.component.scss'],
})
export class OrderPickupdetailsComponent implements OnInit {
  btnType: number = 1;
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @Output() filterEvent = new EventEmitter<any>();
  @Input() item: any;

  data: any = [];
  loading: any = false;
  myColorVaraible1: any = 'white';
  myColorVaraible2: any = '#EE832C';

  filterData: any = {};

  displayedColumns: string[] = [
    'deliveryPartner',
    'orderbatchNumber',
    'orderNumber',
    'pickUpTime',
    'pickUpStreetAddress',
    'houseNumber',
    'unitNumber',
    'city',
    'postalCode',
    'provience',
    'name',
    'phoneNumber',
    'senderEmail',
    'itemName',
  ];

  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);
  imageUrl: any = environment.imageUrl;

  searchEvent: any;

  // filters
  searchValue: any;

  constructor(
    private datePipe: DatePipe,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) {}

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show();
    this.getOrders();
    this.selectOptions(2);
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  createForm() {
    this.router.navigate(['subadminform']);
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  getOrders() {
    let data = {
      status: 1,
    };
    this.service.getRequest(ApiUrl.getassignedOrders).subscribe((res: any) => {
      this.data = JSON.parse(JSON.stringify(res.data));
      this.loading = true;
      this.dataSource.data = res.data;

      if (Object.keys(this.item).length) {
        if (this.item.type) {
          this.filter(this.item.type);
        }

        if (this.item.date) {
          this.dateSearchFilter(this.item.date);
        }

        if (this.item.search) {
          this.searchValue = this.item.search;
          this.applyFilter();
        }

        this.applyFilter();
      }

      this.spinner.hide();
    });
  }

  DpInfo(id: any, orderId: any) {
    this.router.navigate([`/dpstatus/dpdashboard/1/${id._id}/${orderId}`]);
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
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${
      row.position + 1
    }`;
  }

  ngModelDate: any;
  changeDate(val: any) {
    this.ngModelDate = this.datePipe.transform(val, 'MM-dd-yyyy');
    var a = {
      date: this.datePipe.transform(val, 'yyyy-MM-dd'),
      status: 1,
    };
    this.spinner.show();
    let date = this.datePipe.transform(val, 'yyyy-MM-dd');
    this.dataSource.data = this.data.filter(
      (a: any) => String(a.createdAt.slice(0, 10)) == String(date)
    );
    this.spinner.hide();
  }

  createdAtt(e: any) {
    return this.datePipe.transform(e.slice(0, 10), 'dd.MM.YYYY');
  }

  sort1: any = 1;

  selectOptions(index: any) {
    if (index == 1) {
      this.newToOld();
      if (this.sort1 == 1) {
        this.sort1 = 0;
      } else {
        this.sort1 = 1;
      }
    } else if (index == 2) {
      this.oldToNew();
      if (this.sort1 == 2) {
        this.sort1 = 0;
      } else {
        this.sort1 = 2;
      }
    }
  }

  newToOld() {
    this.myColorVaraible2 = 'white';
    this.myColorVaraible1 = '#EE832C';
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
  }

  oldToNew() {
    this.myColorVaraible1 = 'white';
    this.myColorVaraible2 = '#EE832C';
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });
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
    this.filterEvent.emit(this.filterData);

    this.dataSource.data = this.data.filter((x: any) => {
      // date check
      if (this.dateRange && this.dateRange.length) {
        var start = this.dateRange[0];
        var e = new Date(this.dateRange[1]).setHours(23, 59, 59);
        var end = new Date(e);
        this.startDate = start;
        this.endDate = end;
        if (
          new Date(x.createdAt) >= this.startDate &&
          new Date(x.createdAt) <= this.endDate
        ) {
        } else return false;
      }

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();

        if (
          this.filterKey == 1 &&
          x.orderId.pickUp.city.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 2 &&
          x.orderId.pickUp.province.trim().toLowerCase().indexOf(searchValue) ==
            -1
        )
          return false;
        else if (
          this.filterKey == 3 &&
          x.orderNo.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 4 &&
          x.orderId.batchOrderNo.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 5 &&
          x.deliveryPartnerId.name.trim().toLowerCase().indexOf(searchValue) ==
            -1
        )
          return false;
        else if (
          this.filterKey == 6 &&
          x.orderId.pickUp.postalCode
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1
        )
          return false;
      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();

        if (
          x.orderId.pickUp.firstName
            ?.trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          // x.orderId.pickUp.lastName?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.orderId.pickUp.enterStreetAddress
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          x.orderId.pickUp.province
            ?.trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          x.orderId.pickUp.itemName
            ?.trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          x.orderId.pickUp.senderEmail
            ?.trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          x.orderId.pickUp.city?.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
          x.orderId.batchOrderNo.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
          parseInt(x.orderId.pickUp.phone)
            .toString()
            .trim()
            .indexOf(searchValue) == -1 &&
          x.orderNo.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.deliveryPartnerId.dpNumber
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          x.orderId.batchOrderNo.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
          x.deliveryPartnerId.name.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
          x.orderId.pickUp.postalCode
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1
        )
          return false;
      }

      return true;
    });
  }

  // filter function
  filterKey: any;
  name: any;

  filter(val: any) {
    this.name = val;
    this.filterKey = val;
    this.applyFilter();

    // sending to another component
    this.filterData.type = val;
    this.filterEvent.emit(this.filterData);
  }

  // date range picker
  dateRange: any;
  dateSearchData: any = [];
  dateFilter: boolean = false;
  startDate: any;
  endDate: any;

  dateSearchFilter(daterange: any) {
    this.dateRange = daterange;

    this.applyFilter();

    // sending to another component
    this.filterData.date = daterange;
    this.filterEvent.emit(this.filterData);
  }

  track(e: any) {
    // console.log(e);
    this.dialog.open(DpDashboard2Component, {
      height: '90vh',
      width: '80vw',
      data: {
        id: e,
      },
    });
  }
}
