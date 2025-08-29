import { SelectionModel } from '@angular/cdk/collections';
import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { DpInfoComponent } from '../../dp-info/dp-info.component';

import * as moment from 'moment'
import { MatSort } from '@angular/material/sort';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-suspended-dp',
  templateUrl: './suspended-dp.component.html',
  styleUrls: ['./suspended-dp.component.scss']
})
export class SuspendedDPComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService) { }
  @Output() newItemEvent = new EventEmitter<any>();
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort;
  btnType: number = 3
  dpType: number = 1
  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"

  imageUrl = environment.imageUrl

  data: any = []
  loading: any = false
  displayedColumns: string[] = ['name', 'dpNumber', 'phoneNumber', 'activeVehicle', 'suspensionDuration', 'status', 'edit', 'action'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);
  priceArr: any
  adminTypee: any

  filterValue: any

  // filters 
  searchValue: any
  // filter function
  filterKey: any;
  name: any
  sort1: any = 1

  ngOnInit(): void {

    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminTypee = JSON.parse(decrypt)
    this.suspendedDp()
    this.selectOptions(2)
    this.getPricing()
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }


  suspendedDp() {
    this.spinner.show()
    this.service.getRequest(ApiUrl.getSuspendDp).subscribe((res: any) => {
      this.data = res.suspendedData
      this.newItemEvent.emit(res)
      this.dataSource.data = res.suspendedData
      console.log(this.data)
      if (res) {
        this.loading = true
      }
      this.spinner.hide()
    })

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



  onSuspendDriver(id: any) {
    this.spinner.show()
    this.service.putRequest(ApiUrl.suspendDp + id, '').subscribe((res: any) => {

      this.suspendedDp()

      this.spinner.hide()

    })
  }

  endSuspendDriver(id: any) {
    if (this.adminTypee.accessType.dashboard.write == true) {
      this.spinner.show()
      this.service.putRequest(ApiUrl.endSuspend + id, '').subscribe((res: any) => {
        this.suspendedDp()
        this.spinner.hide()
      })
    } else {
      this.toastr.error('You are not authorized to suspend a delivery partners')
    }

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
      return +new Date(b.suspendedDate) - +new Date(a.suspendedDate);
    });

  }

  oldToNew() {
    this.myColorVaraible1 = "white"
    this.myColorVaraible2 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.suspendedDate) - +new Date(b.suspendedDate);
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

  filter(val: any) {
    console.log(val);
    this.name = val;
    this.filterKey = val;
    this.applyFilter();

  }

}
