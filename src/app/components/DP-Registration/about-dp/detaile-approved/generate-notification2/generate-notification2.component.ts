import { Component, Inject, OnInit } from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';

import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-generate-notification2',
  templateUrl: './generate-notification2.component.html',
  styleUrls: ['./generate-notification2.component.scss']
})
export class GenerateNotification2Component implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data: any,
     private service: ApiService,
     private toastr: ToastrService) { }

  email:any
  userName:any
  emailType:any = 'Rejection Email'
  id:any
  message:any = 'We thank you for your interest to join the speedyssey team. We however regret to inform you that we will not be pursuing your candidacy for this role as you did not meet all the requirements needed to admit you. We do appreciate your interest and wish you good luck in your quest.'


  ngOnInit(): void {
    this.email = this.data.dataKey.email
    this.userName = this.data.dataKey.name
    this.id = this.data.dataKey._id
    console.log(this.data)
  }


generateNotification(data:any){
  console.log(data)
  let a = {
   name : this.userName,
   email: this.email,
  message: data.message
  }
  this.service.putRequest(ApiUrl.sendRejectMail + this.id,a).subscribe((res:any)=>{
    console.log(res)
    this.toastr.success('Notification Sent Successfully')
   
    setTimeout(()=>{
      window.location.reload();
    }, 800)
  })

  


}


}
