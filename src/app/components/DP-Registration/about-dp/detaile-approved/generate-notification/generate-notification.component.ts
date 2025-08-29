import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { GenerateNotification2Component } from '../generate-notification2/generate-notification2.component';

import {MAT_DIALOG_DATA} from '@angular/material/dialog';


@Component({
  selector: 'app-generate-notification',
  templateUrl: './generate-notification.component.html',
  styleUrls: ['./generate-notification.component.scss']
})
export class GenerateNotificationComponent implements OnInit {

  emailType:any = 'Congratulatory email'
  userName:any
  email:any
  dpNumber:any
  id:any
  password:any
  message:any = '<p>We wish to inform you that your application as Delivery Partner is sucessful.You are welcome to the Speedyssey Family. We wish you safe driving while you deliver with smiles. Please log in at <a href="https://play.google.com/store/apps/developer?id=speedyssey">....speedyssey app...</a> to complete your on-boarding process.<br>  <b>NOTE:</b> The "......speedyssey app " here is an hyperlink for speedyssey app handle.</p>'
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private router : Router,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.email = this.data.dataKey.data.email
    this.userName = this.data.dataKey.data.name
    this.dpNumber = this.data.dataKey.data.dpNumber
    this.id = this.data.dataKey.data._id
    this.password = this.data.dataKey.res.tempPass
    console.log(this.data)
    console.log(this.message,"check message")
  }

  generateNotification2(data:any){
    console.log(data)
    let a = {
     name : this.userName,
     email: this.email,
     message: data.message,
     password:this.password
    }
    this.service.putRequest(ApiUrl.sendApproveMail + this.id,a).subscribe((res:any)=>{
      console.log(res)
      this.toastr.success('Notification Sent Successfully')
      setTimeout(()=>{
        window.location.reload();
      }, 800)
    })
  }

}
