import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';


@Component({
  selector: 'app-phone-login',
  templateUrl: './phone-login.component.html',
  styleUrls: ['./phone-login.component.scss']
})
export class PhoneLoginComponent implements OnInit {

  phoneNumber: any

  phone: any
  countryCode: any

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
  ) { }
  adminType: any
  ngOnInit(): void {
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    if (this.adminType.phoneVerifyStatus == 1) {
      this.router.navigate(['/dashboard'])
    }


  }


  onSubmit(data: any) {
    let number = {
      countryCode: this.countryCode,
      phone: this.phone
    }
    this.service.putRequest(ApiUrl.savePhone, number).subscribe((res: any) => {
      if (res.success == false) {
        this.toastr.error(res.message)
      } else {
        this.router.navigate([`/login/varifyPhone/${this.countryCode}/${this.phone}`])
        this.toastr.success(res.message)
      }

    })

  }

  checkNumber() {
    if (this.phoneNumber != null) {
      let Data: any = this.phoneNumber;
      this.phone = Data.number
      this.countryCode = Data.dialCode
    }
  }

}
