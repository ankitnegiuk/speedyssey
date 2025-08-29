import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { NgxSpinner } from 'ngx-spinner/lib/ngx-spinner.enum';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

  phoneNumber:any

  phone:any
  countryCode:any

  constructor(
    private router : Router,
    private service : ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {

    
    
  }

 
  onSubmit(data:any){
    this.spinner.show()
    let number = {
      countryCode:this.countryCode,
      phone:this.phone
    }
    this.service.putRequest(ApiUrl.forgetPassword, number).subscribe((res:any)=>{
      this.spinner.hide()
      if(res.success==false){
        this.toastr.error(res.message)
      }else{
        this.router.navigate([`forgetPasswordvarify/${this.countryCode}/${this.phone}`])
        this.toastr.success(res.message)
      }
      
    })
    
  }

  checkNumber(){
    if(this.phoneNumber != null){
      let Data:any = this.phoneNumber;
      this.phone = Data.number
      this.countryCode = Data.dialCode
    }
   }




}
