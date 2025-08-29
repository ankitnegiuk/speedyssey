import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { ApiService } from 'src/app/services/api.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/services/apiUrl';
import { MatSort } from '@angular/material/sort';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-dp-registration',
  templateUrl: './dp-registration.component.html',
  styleUrls: ['./dp-registration.component.scss']
})
export class DpRegistrationComponent implements OnInit {
  @ViewChild(MatPaginator) paginator: any = MatPaginator;

  @ViewChild(MatSort, { static: true }) sort: any = MatSort;

  btnType: number = 1

  imageUrl = environment.imageUrl

  data: any = []
  allDp: any
  pendingDp: any
  approvedDp: any
  rejectedDp: any
  loading: any = false
  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"
  fiterValue: any


  displayedColumns: string[] = ['name', 'registrationDate', 'contactNumber', 'emailAddress', 'status'];

  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  // filters 
  searchValue: any

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    console.log("aaaaa")
    this.spinner.show()
    this.getAllDp()
    this.selectOptions(2)

    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;


  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator

  }


  aboutPage(id: any) {
    console.log(id)
    this.router.navigate([`/registration/aboutdp/${id}`])

  }

  changeTab(index: number) {
    this.btnType = index;
    if (index == 1) {
      window.location.reload();
    }
  }

  getAllDp() {
    this.service.getRequest(ApiUrl.allDpRegistration).subscribe((res: any) => {
      console.log(res)
      this.data = res.data
      this.dataSource.data = res.data
      this.allDp = res.allDp
      this.approvedDp = res.approved
      this.pendingDp = res.pending
      this.rejectedDp = res.rejected
      if (res) {
        this.loading = true
      }
      this.spinner.hide()
    })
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
    // console.log(this.dataSource.data)

  }

  oldToNew() {
    this.myColorVaraible1 = "white"
    this.myColorVaraible2 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });

    // console.log(this.dataSource.data)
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
        if (new Date(x.createdAt) >= this.startDate && new Date(x.createdAt) <= this.endDate) { } else return false
      }

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (this.filterKey == 1 && x.name?.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 2 && parseInt(x.phone).toString().trim().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && x.email.trim().toLowerCase().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          parseInt(x.phone).toString().trim().indexOf(searchValue) == -1 &&
          x.email.trim().toLowerCase().indexOf(searchValue) == -1
        ) return false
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




}




