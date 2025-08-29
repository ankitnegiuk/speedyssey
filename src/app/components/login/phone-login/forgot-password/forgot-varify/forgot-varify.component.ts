import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-forgot-varify',
  templateUrl: './forgot-varify.component.html',
  styleUrls: ['./forgot-varify.component.scss']
})
export class ForgotVarifyComponent implements OnInit {

  num: any
  code: any
  otp: any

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
    this.service.putRequest(ApiUrl.forgetPasswordVarify, dataa).subscribe((res: any) => {
      if (res.success == false) {
        this.spinner.hide()
        this.toastr.error(res.message)
      } else {
        this.toastr.success(res.message)
        this.spinner.hide()
        this.router.navigate([`forgetPasswordChange/${this.num}`])
      }
    })
    this.spinner.hide()

  }


  reSendOtp() {
    this.spinner.show()
    var data = {
      phone: this.num,
      countryCode: this.code
    }
    this.service.putRequest(ApiUrl.resendforgotOtp, data).subscribe((res: any) => {
      this.toastr.success(res.message)
      setTimeout(
        function () {
          location.reload();
        }, 1000);
    })
  }


}
