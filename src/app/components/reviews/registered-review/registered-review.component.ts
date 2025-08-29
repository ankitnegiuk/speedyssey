import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-registered-review',
  templateUrl: './registered-review.component.html',
  styleUrls: ['./registered-review.component.scss'],
})
export class RegisteredReviewComponent implements OnInit {
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;

  data: any = [];

  loading: any = false;

  imageUrl = environment.imageUrl;
  adminType: any;

  registerCount: any = 0;
  nonRegisterCount: any = 0;

  displayedColumns: string[] = [
    'userName',
    'reviewDate',
    'dpName',
    'dpNumber',
    'overallRating',
    'comment',
    'action',
  ];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  btnType: number = 1;

  // filters
  searchValue: any;

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) {}

  changeTab(index: any) {
    this.btnType = index;
    this.btnType = index;
    if (index == 1) {
      this.router.navigate(['review']);
    } else {
      this.router.navigate(['review1']);
    }
  }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    let a: any = localStorage.getItem('data');
    let decrypt: any = this.service.decrypt(a);
    this.adminType = JSON.parse(decrypt);
    this.spinner.show();
    this.getRegisteredReviews();
    this.selectOptions(1);
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  getRegisteredReviews() {
    this.service.getRequest(ApiUrl.getreview).subscribe((res: any) => {
      console.log(res);
      this.registerCount = res.register;
      this.nonRegisterCount = res.nonRegister;
      this.data = res.data;
      this.dataSource.data = res.data;
      //  this.registerCount = this.data.length
      this.loading = true;
      this.spinner.hide();
    });
  }

  deleteReview(id: any) {
    if (this.adminType.accessType.reviews.write == true) {
      this.service
        .deleteRequest(ApiUrl.deleteRegisteredReviews + id)
        .subscribe((res: any) => {
          this.toastr.error(res.message);
        });
      this.getRegisteredReviews();
    } else {
      this.toastr.error('You are not authorized to delete reviews');
    }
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

  resetDateFilter() {
    this.dateRange = '';
    this.applyFilter();
  }

  applyFilter() {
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
          x.customerId.name.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 2 &&
          x.rating.toString().trim().indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 3 &&
          x.deliveryPartnerId.name.trim().toLowerCase().indexOf(searchValue) ==
            -1
        )
          return false;
        else if (
          this.filterKey == 4 &&
          x.deliveryPartnerId.dpNumber
            .trim()
            .toLowerCase()
            .indexOf(searchValue) == -1
        )
          return false;
        else if (
          this.filterKey == 5 &&
          x.comment.trim().toLowerCase().indexOf(searchValue) == -1
        )
          return false;
      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (
          x.customerId.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.rating?.toString().trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
          x.deliveryPartnerId.name.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
          x.deliveryPartnerId.dpNumber
            ?.trim()
            .toLowerCase()
            .indexOf(searchValue) == -1 &&
          x.comment?.trim().toLowerCase().indexOf(searchValue) == -1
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
    this.dateRange = daterange;
    console.log(this.dateRange);
    this.applyFilter();
  }
}
