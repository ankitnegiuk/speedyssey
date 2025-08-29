import { SelectionModel } from '@angular/cdk/collections';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { DpInfoComponent } from '../../dp-info/dp-info.component';

@Component({
  selector: 'app-offline-dp',
  templateUrl: './offline-dp.component.html',
  styleUrls: ['./offline-dp.component.scss']
})
export class OfflineDpComponent implements OnInit {



  constructor(
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService) { }

  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort;
  @Output() newItemEventt = new EventEmitter<any>();
  btnType: number = 3
  dpType: number = 1

  imageUrl = environment.imageUrl
  priceArr: any

  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"
  data: any = []
  loading: any = false

  displayedColumns: string[] = ['name', 'dpNumber', 'phoneNumber', 'activeVehicleClass', 'offlineDuration', 'status', 'action'];
  dataSource = new MatTableDataSource<any>([]);

  selection = new SelectionModel<any>(true, []);

  adminTypee: any

  filterValue: any

  // filters 
  searchValue: any

  ngOnInit(): void {

    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    //  console.log(JSON.parse(this.data))
    this.adminTypee = JSON.parse(decrypt)
    this.getOfflineDp()
    this.selectOptions(2)
    this.getPricing()
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    // this.dataSource.sort = this.sort;
  }
  onBoardingDocument(id: any) {
    this.router.navigate([`/onboarding/dponboardingDoc/${id}`])

  }


  getPricing() {
    this.service.getRequest(ApiUrl.pricing).subscribe((res: any) => {
      this.priceArr = res.data
    })
  }
  getVehicleType(e: any) {
    if (e) {
      let a = this.priceArr.find((a: any) => a._id == e)
      return a.type
    }

  }

  getOfflineDp() {
    this.service.getRequest(ApiUrl.getofflineDp).subscribe((res: any) => {
      // console.log(res)

      this.data = res.data
      this.newItemEventt.emit(res)
      this.dataSource.data = res.data
      if (res) {
        this.loading = true
      }
      this.spinner.hide()
    })
  }



  DpInfo(id: any) {
    // console.log(id)
    this.dialog.open(DpInfoComponent, {
      height: '90vh',
      width: '70vw',
      data: {
        id: id
      }
      //scrollStrategy:'true'
    })

  }

  onSuspendDriver(id: any) {
    if (this.adminTypee.accessType.dashboard.write == true) {
      this.spinner.show()
      this.service.putRequest(ApiUrl.suspendDp + id, '').subscribe((res: any) => {
        this.getOfflineDp()
      })
    }
    else {
      this.toastr.error('You are not authorized to suspend a delivery partners')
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
    this.myColorVaraible2 = "white"
    this.myColorVaraible1 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
    //console.log(this.dataSource.data)

  }

  oldToNew() {
    this.myColorVaraible1 = "white"
    this.myColorVaraible2 = "#EE832C"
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
        else if (this.filterKey == 3 && parseInt(x.phone).toString().trim().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 2 && x.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          parseInt(x.phone).toString().trim().indexOf(searchValue) == -1 &&
          x.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1) return false
      }

      return true;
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


  days(date: any) {
    let todayDate = new Date().getDate()
    let newDate = new Date(date).getDate()
    let time = new Date(date)
    var returnTime = ''
    var currYear = new Date()
    if (date) {
      if (todayDate == newDate) {

        let timee = time.toLocaleString([], { hour12: true, hour: '2-digit', minute: '2-digit' });
        returnTime = timee.slice(0, -3)

      } else {
        if (currYear.getFullYear() != time.getFullYear()) {
          var dd = String(time.getDate()).padStart(2, '0');
          var mm = String(time.getMonth() + 1).padStart(2, '0'); //January is 0!
          var yyyy = String(time.getFullYear());
          returnTime = mm + '.' + dd + '.' + yyyy.slice(2);
        } else {
          let a = time.getMonth() + 1
          const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          let name = month[time.getMonth()];
          returnTime = time.getDate() + ' ' + name
        }
        return returnTime
      }
      return returnTime

    }
    return returnTime
  }
}



