import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/services/api.service';
import { DetaileApprovedComponent } from '../detaile-approved/detaile-approved.component';
import { ApiUrl } from 'src/app/services/apiUrl';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-to-third-party-dialog',
  templateUrl: './to-third-party-dialog.component.html',
  styleUrls: ['./to-third-party-dialog.component.scss']
})
export class ToThirdPartyDialogComponent implements OnInit {

  emailSent: boolean = false;
  email: any
  constructor(
    private dialog: MatDialog,
    private service: ApiService,
    private toaster: ToastrService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }
  dpId: any;
  ngOnInit(): void {
    let email :any = localStorage.getItem('email')
  this.email = email
   
    this.dpId = this.data
  }

  detailApproved() {
    this.dialog.open(DetaileApprovedComponent, {
      //height: '320px',
      width: '400px',
    });
  }

  submit() {
    if (this.email == '' || this.email == null || this.email == undefined) {
      this.toaster.error("Email is required")
      return
    } else {
      console.log(this.email)
      localStorage.setItem('email', this.email)
      var obj = {
        deliveryPartnerId: this.dpId,
        email: this.email
      }
      console.log(obj)
      this.service.postRequest(ApiUrl.thirdPartyMail, obj).subscribe({
        next: (res: any) => {
          console.log(res)
          this.emailSent = true;
        },
        error: (err: any) => {
          console.log(err)
        }
      })
    }

  }

}
