import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { SetPasswordComponent } from './set-password/set-password.component';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-verify-email',
  templateUrl: './verify-email.component.html',
  styleUrls: ['./verify-email.component.scss']
})
export class VerifyEmailComponent implements OnInit {


  otp: any

  constructor(
    private dialog: MatDialog,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    private service: ApiService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<VerifyEmailComponent>


  ) { }

  ngOnInit(): void {
   
  }
  close(){
    this.dialogRef.close()
  }

  onOtpChange(e: any) {
    console.log(e)
    this.otp = e
  }

  reSendOtp() {
    this.spinner.show()
    let email = {
      email: this.data.email
    }

    this.service.postRequest(ApiUrl.emailresendOtp, email).subscribe((res: any) => {
      console.log(res)
      this.spinner.hide()
      this.toastr.success(res.message)
    })
  }

  openDialog() {
    this.spinner.show()

    let data = {
      phone: this.data.phone,
      phoneVerifyToken: this.otp
    }

    console.log(data)

    this.service.putRequest(ApiUrl.forgetPasswordVarify, data).subscribe((res: any) => {
      console.log(res)
      this.spinner.hide()
      if (res.success == false) {
        this.spinner.hide()
        this.toastr.error(res.message)
      } else {
        this.spinner.hide()
        this.toastr.success("Email Varify Successfully")
        this.dialogRef.close()

        this.dialog.open(SetPasswordComponent, {
          // height : '70vh',
          data: this.data,
          width: '50vh',
          autoFocus: false
        })
      }
    })






  }

}
