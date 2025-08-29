
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { DatePipe } from '@angular/common';
import { DpGeoPositionComponent } from '../../dashboard/delivery-Partner/delivery-partner/dp-geo-position/dp-geo-position.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-dp-status',
  templateUrl: './dp-status.component.html',
  styleUrls: ['./dp-status.component.scss']
})
export class DpStatusComponent implements OnInit {

  @ViewChild(MatPaginator) paginator: any = MatPaginator;


  data: any = []
  loading: any = false
  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"
  adminType: any

  displayedColumns: string[] = ['dpNumber', 'fullName', 'email', 'contactNumber', 'country', 'city', 'wallet', 'status', 'track'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);


  // filters 
  searchValue: any

  constructor(
    private datePipe: DatePipe,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog: MatDialog) { }

  currentDate: any;

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    this.getAllDp()
    this.selectOptions(2)

    this.currentDate = new Date();
    // console.log(this.currentDate)



  }

  checkExpiry() {
    var currentdate = new Date();
    this.dataSource.data.filter((x: any) => {
      // console.log(x.document)
      x.document.filter((a: any) => {
        if (a?.expiryDate) {
          if (currentdate > new Date(a.expiryDate)) {
            // console.log("expired document");
            x.expiry = 'true';
          }
        }
      })
    })
    // console.log(this.dataSource.data)
  }

  getAllDp() {
    this.service.getRequest(ApiUrl.dpStatus).subscribe((res: any) => {
      this.data = res.data
      this.dataSource.data = res.data
      this.checkExpiry();
      // console.log(this.data)
      if (res) {
        this.loading = true
      }
      this.spinner.hide()
    })
  }


  ngModelDate: any
  public changeDate(val: any): void {
    this.ngModelDate = this.datePipe.transform(val, 'MM-dd-yyyy');
    var a = {
      date: this.ngModelDate,

    }
    this.spinner.show()
    let date = this.datePipe.transform(val, 'yyyy-MM-dd')
    this.dataSource.data = this.data.filter((a: any) => String(a.createdAt.slice(0, 10)) == String(date))
    this.spinner.hide()

  }
  createdAtt(e: any) {
    return this.datePipe.transform(e.slice(0, 10), 'dd.MM.YYYY')
  }

  onSuspendDriver(id: any) {
    if (this.adminType.accessType.dpStatus.write == true) {
      this.spinner.show()
      this.service.putRequest(ApiUrl.suspendDp + id, '').subscribe((res: any) => {
        this.getAllDp()
        this.toastr.success("Suspended Successfully")
      })
    }
    else {
      this.toastr.error('You are not authorized to change the status ')
    }
  }

  dpdashboard(id: any) {
    this.router.navigate([`/dpstatus/dpdashboard/1/${id}/orderId`])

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

  openGeoLocation(latLong: any) {
    this.dialog.open(DpGeoPositionComponent, {
      width: '70vw',
      data: latLong

    })
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {

    this.dataSource.data = this.data.filter((x: any) => {

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (this.filterKey == 1 && x.dpNumber?.trim().toLowerCase().indexOf(searchValue) == -1) return false
        if (this.filterKey == 2 && x.name?.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && x.email.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 4 && parseInt(x.phone).toString().trim().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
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
    // console.log(val);
    this.name = val;
    this.filterKey = val;
    this.applyFilter();
  }

  dpInfo(id: any) {
    this.router.navigate(['/onboarding/dponboardingDoc/' + id])
  }

  endSuspendDriver(id: any) {
    if (this.adminType.accessType.dpStatus.write == true) {
      this.spinner.show()
      this.service.putRequest(ApiUrl.endSuspend + id, '').subscribe((res: any) => {
       this.getAllDp();
        this.spinner.hide()
      })
    } else {
      this.toastr.error('You are not authorized to suspend a delivery partners')
    }

  }

}
