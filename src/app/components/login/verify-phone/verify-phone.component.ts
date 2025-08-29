import { ConditionalExpr } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { data } from 'jquery';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-verify-phone',
  templateUrl: './verify-phone.component.html',
  styleUrls: ['./verify-phone.component.scss']
})
export class VerifyPhoneComponent implements OnInit {
  num: any
  code: any
  otp: any
  adminType: any
  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private Activatedroute: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {

    this.num = this.Activatedroute.snapshot.paramMap.get("number");
    this.code = this.Activatedroute.snapshot.paramMap.get("code");

    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    if (this.adminType.phoneVerifyStatus == 1) {
      this.router.navigate(['/dashboard'])
    }
  }

  onOtpChange(e: any) {
    this.otp = e
  }


  onSubmit() {
    this.spinner.show()
    let dataa = {
      phone: this.num,
      phoneVerifyToken: this.otp
    }
    this.service.putRequest(ApiUrl.verifyNumber, dataa).subscribe((res: any) => {
      if (res.success == false) {
        this.spinner.hide()
        this.toastr.error(res.message)
      } else {

        localStorage.setItem('data', this.service.encrypt(JSON.stringify(res.data)));
        this.toastr.success(res.message)
        this.router.navigate(['/login/changePassword'])
      }
    })
  }

  reSendOtp() {
    let dataa = {
      phone: this.num,
      countryCode: this.code
    }
    this.spinner.show()
    this.service.putRequest(ApiUrl.resendOtp, dataa).subscribe((res: any) => {
      this.toastr.success(res.message)
      this.spinner.hide()
    })
  }

}
