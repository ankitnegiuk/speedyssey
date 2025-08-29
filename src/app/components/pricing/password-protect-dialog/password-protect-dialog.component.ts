import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { data } from 'jquery';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { ContinueWithEmailDialogComponent } from './continue-with-email-dialog/continue-with-email-dialog.component';

@Component({
  selector: 'app-password-protect-dialog',
  templateUrl: './password-protect-dialog.component.html',
  styleUrls: ['./password-protect-dialog.component.scss']
})
export class PasswordProtectDialogComponent implements OnInit {

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<PasswordProtectDialogComponent>

  ) { }

  password: any
  type: any = `password`;
  show: any = 'show';

  showw2() {
    this.type = 'text';
    this.show = 'hide';
  }
  hide2() {
    this.type = 'password';
    this.show = 'show';
  }

  ngOnInit(): void {
  }

  matchPassword() {
    this.spinner.show()
    let pwd = {
      password: this.password
    }

    if (this.password) {
      this.service.postRequest(ApiUrl.matchPassword, pwd).subscribe((res: any) => {
        console.log(res)

        if (res.success == false) {
          this.spinner.hide()
          this.toastr.error(res.message)
        } else {
          console.log(res)
          this.toastr.success("Password Match.")
          var data = {
            index: 1
          }
          this.dialogRef.close(data);
          this.spinner.hide()
        }

      })
    } else {
      this.spinner.hide()
      this.toastr.error('Password is Required')
    }
  }

  openDialog() {
    var data = {
      type: 1
    }
    this.dialog.open(ContinueWithEmailDialogComponent, {
      data: data,
      autoFocus: false
    })
  }

}
