import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) { }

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


  emailPattern: any = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  passwordPattern: any = '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{6,}$';

  ngOnInit(): void {
    this.spinner.hide()
    if (localStorage.getItem('speedyLogin')) {
      this.router.navigate(['/dashboard']);
    } else {
      this.router.navigate(['/login']);
    }

  }

  forgotPassword() {
    this.router.navigate(['/login/forgotpassword'])

  }



  onSubmit(formdata: any) {
    this.spinner.show()
    this.service
      .postRequest(ApiUrl.adminLogin, formdata)
      .subscribe((res: any) => {
        if (res.success == true) {

          if (res.data.status == 1) {
            this.toastr.error('Your Account Has Been Suspended')
          } else {
            localStorage.setItem('token', res.jwtToken);
            localStorage.setItem('data', this.service.encrypt(JSON.stringify(res.data)));
            if (res.data.phoneVerifyStatus == 0) {
              this.router.navigate(['/login/loginWithPhone']);
            } else {
              localStorage.setItem('speedyLogin', 'true');
              this.spinner.hide()
              this.router.navigate(['/dashboard']);
              this.toastr.success(res.message);
            }
          }

        } else {
          this.spinner.hide()
          this.toastr.error(res.message);
        }
        this.spinner.hide()
      });

  }
}
