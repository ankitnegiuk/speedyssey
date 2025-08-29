import { Component, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import {MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-set-password',
  templateUrl: './set-password.component.html',
  styleUrls: ['./set-password.component.scss']
})
export class SetPasswordComponent implements OnInit {

  
  type: any = `password`;
  show: any = 'show';
  
  showw() {
    this.type = 'text';
    this.show = 'hide';
  }
  hide() {
    this.type = 'password';
    this.show = 'show';
  }
  close(){
    this.dialogRef.close()
  }


  type1: any = `password`;
  show1: any = 'show';
  
  showw1() {
    this.type1 = 'text';
    this.show1 = 'hide';
  }
  hide1() {
    this.type1 = 'password';
    this.show1 = 'show';
  }

  type2: any = `password`;
  show2: any = 'show';
  

  constructor(
    private router : Router,
    private service : ApiService,
    private toastr: ToastrService,

    private spinner: NgxSpinnerService,
    private dialogRef: MatDialogRef<SetPasswordComponent>,
 
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
   
 
  }


  onSubmit(data:any){
    this.spinner.show()
    console.log(data)
    let val = {
      password :data.password,
      phone : this.data.phone
       }
  this.service.putRequest(ApiUrl.changePassword, val).subscribe((res:any)=>{
    console.log(res)
    this.spinner.hide()
    if(res.success== false){
 this.toastr.error(res.message)
    }else{
      this.spinner.hide()
      this.toastr.success(res.message)
      this.dialogRef.close()
    }
  })
    
  }

}
