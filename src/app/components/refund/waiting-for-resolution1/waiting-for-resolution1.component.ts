import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/services/api.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { MapsAPILoader } from '@agm/core';
import { DpDashboard2Component } from '../../Dp-status/dp-dashboard2/dp-dashboard2.component';

declare var $: any;

@Component({
  selector: 'app-waiting-for-resolution1',
  templateUrl: './waiting-for-resolution1.component.html',
  styleUrls: ['./waiting-for-resolution1.component.scss'],
})
export class WaitingForResolution1Component implements OnInit {
  @ViewChild(MatPaginator) paginator: any = MatPaginator;
  distance: number;
  priceArr: any;
  category: any;
  calculateAmount: any;
  amount: any;
  finalAmount: number;

  constructor(
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private mapsAPILoader: MapsAPILoader,
    private router: Router
  ) { }
  rowData: any;

  loading: any = false;
  imgUrl: any;

  data: any = [];
  myColorVaraible1: any = 'white';
  myColorVaraible2: any = '#EE832C';

  displayedColumns: string[] = [
    'orderNumber',
    'deliveryPartner',
    'reason',
    'endUser',
    'agreedResolution',
  ];

  // refund contact

  checkedd: boolean = false;
  checked1: boolean = false;
  checked3: boolean = false;

  checkboxes: any;
  checkbox: any;
  selectedCheckBox: any;
  processCompleteData: any;
  orderDetails: any;
  barCodeValue: string;
  dpHoldProcessData: any;
  fdProcessSuccessData: any;

  dataSource = new MatTableDataSource<any>([]);

  // filters
  searchValue: any;
  refundContactData: any;

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;

    this.filterKey = 0;
    this.spinner.show();
    this.imgUrl = environment.imageUrl;
    this.completedDeliveryJobs();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  completedDeliveryJobs() {
    this.service.getRequest(ApiUrl.completerefund).subscribe((res: any) => {
      console.log(res, 'completeRefund')
      this.data = res.data;
      this.dataSource.data = res.data;
      if (res) {
        this.loading = true;
      }
      this.spinner.hide();
    });
  }

  getDataById(id: any) {
    console.log(id)
    if (id != undefined) {
      this.spinner.show();
      this.service.getRequest(ApiUrl.getOrderById + id).subscribe((res: any) => {
        console.log(res)
        var value = res.data;

        this.spinner.hide();
        this.track(value);
      });
    }
  }

  highlight() {
    this.router.navigate(['/dashboard/ordercomponent/1/1/3']);
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {
    this.dataSource.data = this.data.filter((x: any) => {
      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (
          this.filterKey == 1 &&
          x.dropOff.orderNo?.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 2 &&
          x.dropOff.dp.name.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 3 &&
          x.explanation.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 4 &&
          x.dropOff.order.enduser.name
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 5 &&
          parseInt(x.dropOff.order.enduser.phone)
            .toString()
            .trim()
            .indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 6 &&
          x.dropOff.order.enduser.email
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1
        )
          return false;
      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (
          x.dropOff.orderNo?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.dropOff.dp.name.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.explanation.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.dropOff.order.enduser.name
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          parseInt(x.dropOff.order.enduser.phone)
            .toString()
            .trim()
            .indexOf(searchValue) == -1 &&
          x.dropOff.order.enduser.email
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
  }

  track(e: any) {
    this.dialog.open(DpDashboard2Component, {
      height: '90vh',
      width: '80vw',
      data: {
        id: e,
      },
    });
  }
}
