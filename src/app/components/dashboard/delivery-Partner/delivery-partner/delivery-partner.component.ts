
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { DpInfoComponent } from '../dp-info/dp-info.component';
import { ApiService } from 'src/app/services/api.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { ApiUrl } from 'src/app/services/apiUrl';
import { MatSort } from '@angular/material/sort';
import { DpGeoPositionComponent } from './dp-geo-position/dp-geo-position.component';
import * as moment from 'moment';
import { environment } from 'src/environments/environment';
@Component({
  selector: 'app-delivery-partner',
  templateUrl: './delivery-partner.component.html',
  styleUrls: ['./delivery-partner.component.scss']
})
export class DeliveryPartnerComponent implements OnInit {

  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort;

  constructor(
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService) { }


  btnType: number = 3
  dpType: number = 1

  imageUrl = environment.imageUrl

  loading: any = false
  data: any = []

  displayedColumns: string[] = ['name', 'dpNumber', 'phoneNumber', 'activeVehicle', 'onlineDuration', 'geoPosition', 'status', 'action'];

  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  onlineDpLength: any
  offlineDpLength: any
  suspendesDpLength: any

  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"
  priceArr: any
  adminTypee: any
  filterValue: any

  // filters 
  searchValue: any


  ngOnInit(): void {

    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.route.params.subscribe(param => {
      this.deliveryPartner(param.index)
    })
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminTypee = JSON.parse(decrypt)
    this.spinner.show()
    this.getOnlineDp()
    this.selectOptions(2)
    this.getPricing()
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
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
  onBoardingDocument(id: any) {
    this.router.navigate([`/onboarding/dponboardingDoc/${id}`])

  }


  openGeoLocation(latLong: any) {
    this.dialog.open(DpGeoPositionComponent, {
      width: '70vw',
      data: latLong

    })


  }


  getOnlineDp() {
    this.service.getRequest(ApiUrl.getonlineDp).subscribe((res: any) => {
      this.data = res.data
      this.dataSource.data = res.data
      this.spinner.hide()
      this.onlineDpLength = res.online
      this.offlineDpLength = res.offline
      this.suspendesDpLength = res.suspend

      if (res) {
        this.loading = true
      }
    })

  }

  onSuspendDriver(id: any) {
    if (this.adminTypee.accessType.dashboard.write == true) {
      this.spinner.show()
      this.service.putRequest(ApiUrl.suspendDp + id, '').subscribe((res: any) => {
        this.getOnlineDp()
      })
    } else {
      this.toastr.error('You are not authorized to suspend a delivery partners')
    }


  }

  endSuspendDriver(id: any) {
    this.spinner.show()
    this.service.putRequest(ApiUrl.endSuspend + id, '').subscribe((res: any) => {
      this.getOnlineDp()
    })
  }



  goback() {
    this.router.navigate(['/dashboard'])
  }

  getData(e: any) {
    this.onlineDpLength = e.data
    this.offlineDpLength = e.offline
    this.suspendesDpLength = e.suspend
  }

  getOfflineDPs(e: any) {
    this.onlineDpLength = e.online
    this.offlineDpLength = e.offline
    this.suspendesDpLength = e.suspend
  }

  deliveryPartner(index: any) {

    this.spinner.show()
    this.dpType = index
    this.router.navigate([`/dashboard/ordercomponent/3/1/${index}`])
    this.getOnlineDp()
  }

  DpInfo(id: any) {
    this.dialog.open(DpInfoComponent, {
      height: '90vh',
      width: '70vw',
      data: {
        id: id
      }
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
        else if (this.filterKey == 2 && x.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && parseInt(x.phone).toString().trim().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.dpNumber.trim().toLowerCase().indexOf(searchValue) == -1 &&
          parseInt(x.phone).toString().trim().indexOf(searchValue) == -1) return false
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

  day(date1: any) {
    // console.log(date1)
    let date2 = new Date()
    var start = moment(date1);
    var end = moment(date2);
    return end.diff(start, "days")
  }

}
