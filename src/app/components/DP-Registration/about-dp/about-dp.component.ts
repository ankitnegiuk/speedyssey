import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { ImageDialogComponent } from '../../image-dialog/image-dialog.component';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { DetailRejectedComponent } from './detail-rejected/detail-rejected.component';
import { DetaileApprovedComponent } from './detaile-approved/detaile-approved.component';
import { ToThirdPartyDialogComponent } from './to-third-party-dialog/to-third-party-dialog.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-about-dp',
  templateUrl: './about-dp.component.html',
  styleUrls: ['./about-dp.component.scss']
})
export class AboutDpComponent implements OnInit {
  documents: any;
  loading: boolean;
  vehicleType: any;
  activeIndex: number;
  vehicle_id: any;
  vehicleStatus: any;
  vehicleTypeName: any;
  vehicleModel: any;
  vehicleYear: any;
  vehiclePlateNumber: any;
  vehicleImg: any;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private location: Location
  ) { }

  id: any
  data: any = []
  screeningQues: any = []
  getVehicle: any
  languages = []

  vehicles1: any = []
  vehicles2: any = []
  vehicles3: any = []
  vehicle: any = []

  imageUrl: any

  dpRegistrationStatus: any

  reason: any
  adminType: any

  ngOnInit(): void {
    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)

    this.getVehicleList()
    this.imageUrl = environment.imageUrl
    this.id = this.route.snapshot.paramMap.get("id");
    // this.getdpInfoById()
  }

  activeTab: number = 1


  goback() {
    this.router.navigate(['/registration/dpregistration'])
  }

  imageEnlarge(img: any) {
    this.dialog.open(ImageDialogComponent, {
      height: '90vh',
      autoFocus: false,
      width: '80vw',
      data: img
    })
  }



  getdpInfoById() {
    this.service.getRequest(ApiUrl.dpInfo + this.id).subscribe((res: any) => {
      console.log(res, "check response")
      this.data = res?.data;
      this.documents = res?.document;
      this.vehicle = res?.vehicle;
      this.languages = this.data?.language;
      this.dpRegistrationStatus = this.data?.dpRegistrationStatus;
      this.screeningQues = res?.question;
      if (res) {
        this.loading = true
      }
      this.changeTab(0)
      this.spinner.hide();
    });


  }

  getVehicleList() {
    this.service.getRequest(ApiUrl.getVehicleList).subscribe((res: any) => {
      this.getVehicle = res?.data;
      this.getdpInfoById()
    })
  }

  vehiclee(e: any) {
    console.log(e, "value of e");

    let a = this.getVehicle.find((a: any) => a?._id == e);
    this.vehicleType = a?.type;
  }

  approveVehicle(vehicleId: any, status: number) {
    console.log(vehicleId, status, "check approve fcn")
    this.spinner.show();
    this.service.putRequest(ApiUrl.dpVehicleApprove + vehicleId, { "status": status }).subscribe((res: any) => {
      console.log(res,);
      this.getdpInfoById()
      this.spinner.hide();
    })
  }

  changeTab(index: any) {
    this.activeTab = index + 1;
    this.vehiclee(this.vehicle[index]?.type)

    switch (this.activeTab) {
      case this.activeTab: {
        this.activeIndex = this.activeTab;
        this.vehicle_id = this.vehicle[index]?._id;
        this.vehicleStatus = this.vehicle[index]?.status;
        this.vehicleTypeName = this.vehicleType;
        this.vehicleModel = this.vehicle[index]?.model;
        this.vehicleYear = this.vehicle[index]?.year;
        this.vehiclePlateNumber = this.vehicle[index]?.plateNumber;
        this.vehicleImg = this.vehicle[index]?.images;
        break;
      }

      default: {
        break;
      }
    }
  }

  toThirdParty() {
    const dialogRef = this.dialog.open(ToThirdPartyDialogComponent, {
      height: '300px',
      width: '400px',
      data: this.data._id
    })
    dialogRef.afterClosed().subscribe(() => this.router.navigate([`/registration/dpregistration`]))
      ;
  }


  detailApproved() {
    // this.spinner.show()
    let a = {
      reason: ''
    }
    var dialogData = {
      name: 'Are you sure you want to approve delivery partner ?'
    }

    this.dialog.open(ConfirmationDialogComponent, {
      height: '320px',
      width: '400px',
      data: dialogData
    }).afterClosed().subscribe((res: any) => {

      if (res == 'ok') {
        this.service.putRequest(ApiUrl.approveRegistration + this.id, '').subscribe((ress: any) => {
          if (ress) {
            const dialogRef = this.dialog.open(DetaileApprovedComponent, {
              width: '400px',
              data: {
                dataKey: {
                  data: this.data, res: ress
                }
              }
            })
          }
        })
      }

    });
  }

  detailRejected() {
    var reject = ((document.getElementById("rejected") as HTMLInputElement).value);
    var a = {
      reason: reject
    }

    var dialogData = {
      name: 'Are you sure you want to reject delivery partner ?'
    }
    this.dialog.open(ConfirmationDialogComponent, {
      height: '320px',
      width: '400px',
      data: dialogData
    }).afterClosed().subscribe((ress: any) => {
      if (ress == 'ok') {
        this.service.putRequest(ApiUrl.rejectRegistration + this.id, a).subscribe((res: any) => {
          if (res) {
            const dialogRef = this.dialog.open(DetailRejectedComponent, {
              width: '400px',
              data: {
                dataKey: this.data
              }
            })
          }
        })

      }

    })



  }
  onHold() {

    var reject = ((document.getElementById("rejected") as HTMLInputElement).value);
    var a = {
      reason: reject
    }

    var dialogData = {
      name: 'Are you sure you want to hold delivery partner ?'
    }
    this.dialog.open(ConfirmationDialogComponent, {
      height: '320px',
      width: '400px',
      data: dialogData
    }).afterClosed().subscribe((ress: any) => {
      if (ress == 'ok') {
        this.service.putRequest(ApiUrl.onholdRegistration + this.id, a).subscribe((res: any) => {
          this.toastr.success(res.message)
          this.getdpInfoById()
        })

      }

    })


  }


  onBoardingDocument() {
    this.router.navigate([`/onboarding/dponboardingDoc/${this.id}`])

  }


  rejectionSelect(e: any) {
    // console.log(e.value)
    this.reason = e.value
  }


}
