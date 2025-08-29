import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent implements OnInit {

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

  showw2() {
    this.type2 = 'text';
    this.show2 = 'hide';
  }
  hide2() {
    this.type2 = 'password';
    this.show2 = 'show';
  }




  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

  }


  onSubmit(data: any) {
    this.service.putRequest(ApiUrl.changeTempPassword, data).subscribe((res: any) => {
      if (res.success == false) {
        this.toastr.error(res.message)
      } else {
        this.toastr.success(res.message)
        this.router.navigate(['/login'])
      }
    })

  }

}
