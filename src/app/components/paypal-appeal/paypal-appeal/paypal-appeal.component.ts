import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-paypal-appeal',
  templateUrl: './paypal-appeal.component.html',
  styleUrls: ['./paypal-appeal.component.scss']
})
export class PaypalAppealComponent implements OnInit {
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;

  data: any = []

  loading: any = false

  displayedColumns: string[] = ['name', 'payoutPeriod', 'status'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  imageUrl: any = environment.imageUrl

  // filters 
  searchValue: any

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService

  ) { }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    this.selectOptions(1)
    this.payOutList()
  }

  payOutList() {
    this.spinner.show()
    this.service.getRequest(ApiUrl.getpayoutappeal).subscribe((res: any) => {
      console.log(res)
      this.loading = true
      this.data = res.data
      this.dataSource.data = res.data
      this.spinner.hide()
    })

  }


  payoutDetail(id: any) {
    this.router.navigate([`payoutdetail/${id}`])
  }


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator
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
    // console.log(this.dataSource.data)

  }

  oldToNew() {

    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });

    // console.log(this.dataSource.data)
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {

    this.dataSource.data = this.data.filter((x: any) => {
      console.log(this.data)

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (this.filterKey == 1 && x.deliveryPartnerId.firstName.trim().toLowerCase().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.deliveryPartnerId.firstName?.trim().toLowerCase().indexOf(searchValue) == -1) return false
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

}