import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { ConfirmationDialogComponent } from '../../DP-Registration/confirmation-dialog/confirmation-dialog.component';
import { ImageDialogComponent } from '../../image-dialog/image-dialog.component';
import { Location } from '@angular/common'
import { Console, log } from 'console';
@Component({
  selector: 'app-dp-onboarding-document',
  templateUrl: './dp-onboarding-document.component.html',
  styleUrls: ['./dp-onboarding-document.component.scss']
})
export class DpOnboardingDocumentComponent implements OnInit {

  activeTab: number = 1
  languages: any;
  dpRegistrationStatus: any;
  screeningQues: any;
  vehicles1: any;
  vehicles2: any;
  vehicles3: any;
  getVehicle: any;
  vehicleData: any;
  vehicleType: any;
  vehicleTypeName: any;
  vehicleModel: any;
  vehicleYear: any;
  vehicleImg: any;
  vehiclePlateNumber: any;
  activeIndex: number;
  vehicleStatus: any;
  vehicle_id: any;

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
  documents: any = []

  loading: any = false
  vehicle: any

  imageUrl: any
  adminType: any


  ngOnInit(): void {
    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    this.getVehicleList()
    //  console.log(this.adminType)
    this.imageUrl = environment.imageUrl
    this.id = this.route.snapshot.paramMap.get("id");
    this.getdpInfoById();
  }

  imageEnlarge(img: any) {
    this.dialog.open(ImageDialogComponent, {
      height: '90vh',
      autoFocus: false,
      width: '80vw',
      data: img
    })
  }

  checkExpiry(date:any) {
    var currentdate = new Date();
          if (currentdate > new Date(date)) {
           return true
          }
        else{
          return false
        }
  }

  checkFile(file: any) {

    return file.split('.').pop();
  }


  goback() {
    this.location.back()
  }


  date(datee: any) {
    const date = new Date(datee)

    if (datee) {
      return date
    } else {
      return ''
    }

  }


  approved(e: any) {
    let name: any
    if (e == 1) {
      name = 'Are you sure you want to approve the submission of this  document update?'
    }
    else if (e == 2) {
      name = 'Are you sure you want to reject the submission of this document update?'
    } else {
      name = 'Are you sure you want to keep on hold the submission of this document update?'
    }
    let a = {
      documentApproved: e
    }
    var dialogData = {
      name: name
    }
    this.dialog.open(ConfirmationDialogComponent, {
      height: '320px',
      width: '400px',
      data: dialogData
    }).afterClosed().subscribe((ress: any) => {
      if (ress == 'ok') {
        this.service.putRequest(ApiUrl.documentApproved + this.id, a).subscribe((res: any) => {
          this.toastr.success("Updated Successfully")
          this.getdpInfoById()
          this.spinner.hide()
        })
      }
    })


  }


  getdpInfoById() {
    this.service.getRequest(ApiUrl.dpInfo + this.id).subscribe((res: any) => {
      console.log(res,"check response")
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
      
    })
  }

  vehiclee(e: any) {   
    let a = this.getVehicle?.find((a: any) => a?._id == e);
    this.vehicleType = a?.type;    
  }

  approveVehicle(vehicleId:any,status:number){
    console.log(vehicleId,status,"check approve fcn")
    this.spinner.show();
    this.service.putRequest(ApiUrl.dpVehicleApprove + vehicleId ,{"status":status}).subscribe((res: any) => {
      console.log(res,);
      this.getdpInfoById()
      this.spinner.hide();
    })
  }

  changeTab(index: any) {    
    this.activeTab = index + 1;
    this.vehiclee(this.vehicle[index]?.type)

    switch(this.activeTab){
      case this.activeTab: {        
        this.activeIndex =  this.activeTab;
        this.vehicle_id = this.vehicle[index]?._id;
        this.vehicleStatus = this.vehicle[index]?.status;
        this.vehicleTypeName = this.vehicleType;
        this.vehicleModel = this.vehicle[index]?.model;
        this.vehicleYear = this.vehicle[index]?.year;
        this.vehiclePlateNumber = this.vehicle[index]?.plateNumber;
        this.vehicleImg = this.vehicle[index]?.images;
        break;
      }

      default:{
        break;
      }
    }
  }
}
