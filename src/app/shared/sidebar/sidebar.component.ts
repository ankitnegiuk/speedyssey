import { Component, Input, OnInit } from '@angular/core';

import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

import { MatDialog } from '@angular/material/dialog';
import { CorporateExcelComponent } from 'src/app/components/corporate-account/corporate-account/corporate-excel/corporate-excel.component';
import { Router } from '@angular/router';
import { Location } from '@angular/common'



@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  @Input() index: any

  dashboard: any
  dpRegistration: any
  dpOnboarding: any
  dpStatus: any
  refund: any
  corporateAccount: any
  dpCalender: any
  payoutAppeal: any
  dpWallet: any
  pricingModel: any
  banners: any
  promotions: any
  reviews: any
  guidelines: any
  support: any
  pushNotification: any

  data: any
  sideBarData: any

  constructor(
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private dialog: MatDialog,
    private router: Router,
    private location: Location
  ) { }


  // @Input() index : any
  // constructor() { }

  public menuItems: any;
  ngOnInit() {

    this.data = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(this.data)
    // console.log(JSON.parse(decrypt))

    //  console.log(JSON.parse(this.data))
    this.sideBarData = JSON.parse(decrypt)


    if (this.sideBarData.accessType.dashboard.read == false && this.sideBarData.accessType.dashboard.write == false) {
      this.dashboard = 0
    }
    else {
      this.dashboard = 1
    }

    if (this.sideBarData.accessType.dpRegistration.read == false && this.sideBarData.accessType.dpRegistration.write == false) {
      this.dpRegistration = 0
      // console.log(this.sideBarData.accessType.dpRegistration)
    } else {
      this.dpRegistration = 1
    }

    if (this.sideBarData.accessType.dpOnboarding.read == false && this.sideBarData.accessType.dpOnboarding.write == false) {
      this.dpOnboarding = 0
    } else {
      this.dpOnboarding = 1
    }


    if (this.sideBarData.accessType.dpStatus.read == false && this.sideBarData.accessType.dpStatus.write == false) {
      this.dpStatus = 0
    } else {
      this.dpStatus = 1
    }

    if (this.sideBarData.accessType.refund.read == false && this.sideBarData.accessType.refund.write == false) {
      this.refund = 0
    } else {
      this.refund = 1
    }

    if (this.sideBarData.accessType.corporateAccount.read == false && this.sideBarData.accessType.corporateAccount.write == false) {
      this.corporateAccount = 0
    } else {
      this.corporateAccount = 1
    }

    if (this.sideBarData.accessType.dpCalender.read == false && this.sideBarData.accessType.dpCalender.write == false) {
      this.dpCalender = 0
    } else {
      this.dpCalender = 1
    }

    if (this.sideBarData.accessType.payoutAppeal.read == false && this.sideBarData.accessType.payoutAppeal.write == false) {
      this.payoutAppeal = 0
    } else {
      this.payoutAppeal = 1
    }

    if (this.sideBarData.accessType.dpWallet.read == false && this.sideBarData.accessType.dpWallet.write == false) {
      this.dpWallet = 0
    } else {
      this.dpWallet = 1
    }

    if (this.sideBarData.accessType.pricingModel.read == false && this.sideBarData.accessType.pricingModel.write == false) {
      this.pricingModel = 0
    } else {
      this.pricingModel = 1
    }

    if (this.sideBarData.accessType.banners.read == false && this.sideBarData.accessType.banners.write == false) {
      this.banners = 0
    } else {
      this.banners = 1
    }

    if (this.sideBarData.accessType.promotions.read == false && this.sideBarData.accessType.promotions.write == false) {
      this.promotions = 0
    } else {
      this.promotions = 1
    }

    if (this.sideBarData.accessType.reviews.read == false && this.sideBarData.accessType.reviews.write == false) {
      this.reviews = 0
    } else {
      this.reviews = 1
    }

    if (this.sideBarData.accessType.guidelines.read == false && this.sideBarData.accessType.guidelines.write == false) {
      this.guidelines = 0
    } else {
      this.guidelines = 1
    }

    if (this.sideBarData.accessType.support.read == false && this.sideBarData.accessType.support.write == false) {
      this.support = 0
    } else {
      this.support = 1
    }

    if (this.sideBarData.accessType.pushNotification.read == false && this.sideBarData.accessType.pushNotification.write == false) {
      this.pushNotification = 0
    } else {
      this.pushNotification = 1
    }



  }


  logOut() {
    //token data
    localStorage.removeItem('token');
    localStorage.removeItem('data');
    this.router.navigate(['/login']);
    this.toastr.success("Log Out Successfully")
  }

  openExcelDialog() {
    this.dialog.open(CorporateExcelComponent, {
      // height : '90vh',
      //     width:'60vw', 
      autoFocus: false
    }).afterClosed().subscribe((res: any) => {
      if (res) {
        window.location.reload()
      }
    })
  }

}
