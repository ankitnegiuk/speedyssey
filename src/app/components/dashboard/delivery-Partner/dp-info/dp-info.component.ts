import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ImageDialogComponent } from 'src/app/components/image-dialog/image-dialog.component';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-dp-info',
  templateUrl: './dp-info.component.html',
  styleUrls: ['./dp-info.component.scss']
})
export class DpInfoComponent implements OnInit {

  id: any

  imageUrl: any


  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<DpInfoComponent>,
    private route: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) {
    console.log(data)
    this.id = data.id
  }

  activeTab: number = 1
  activeBtn: number = 1

  data1: any = []
  documents: any = []
  screeningQues: any = []

  vehicles: any
  vehicles1: any = []
  vehicles2: any = []
  vehicles3: any = []
  comments: any
  schedule: any

  loading: any = false

  ngOnInit(): void {
    this.imageUrl = environment.imageUrl
    this.spinner.show()
    this.getDpInfo()
    // this. getregisterdVehicle()
  }
  checkFile(file: any) {

    return file.split('.').pop();
  }

  getDpInfo() {
    this.service.getRequest(ApiUrl.dpInfo + this.id).subscribe((res: any) => {
      console.log(res)
      console.log(res.data)
      this.data1 = res.data
      this.documents = res.document
      this.screeningQues = res.question
      this.vehicles = res.vehicle
      this.schedule = res.schedule
      this.comments = res.rating
      this.vehicles1 = res.vehicle[0]
      this.vehicles2 = res.vehicle[1]
      this.vehicles3 = res.vehicle[2]
      this.loading = true

      this.spinner.hide()
    })
  }

  date(datee: any) {
    const date = new Date(datee)
    return date
  }

  close() {
    this.dialogRef.close()
  }

  imageEnlarge(img: any) {
    this.dialog.open(ImageDialogComponent, {
      height: '90vh',

      autoFocus: false,
      width: '80vw',
      data: img
    })
  }


  changeTab(index: number) {
    this.activeTab = index
  }

  changeBtn(index: number) {
    this.activeBtn = index
  }

}
