import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-forget-pass-change',
  templateUrl: './forget-pass-change.component.html',
  styleUrls: ['./forget-pass-change.component.scss']
})
export class ForgetPassChangeComponent implements OnInit {


  type: any = `password`;
  show: any = 'show';

  type1: any = `password`;
  show1: any = 'show';


  num: any
  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private Activatedroute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.num = this.Activatedroute.snapshot.paramMap.get("num");
  }

  showw() {
    this.type = 'text';
    this.show = 'hide';
  }
  hide() {
    this.type = 'password';
    this.show = 'show';
  }

  showw1() {
    this.type1 = 'text';
    this.show1 = 'hide';
  }
  hide1() {
    this.type1 = 'password';
    this.show1 = 'show';
  }


  onSubmit(data: any) {
    let val = {
      password: data.password,
      phone: this.num
    }
    this.service.putRequest(ApiUrl.changePassword, val).subscribe((res: any) => {
      if (res.success == false) {
        this.toastr.error(res.message)
      } else {
        this.toastr.success(res.message)
        this.router.navigate(['/login'])
      }
    })

  }

}
