import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { VerifyEmailComponent } from './verify-email/verify-email.component';

@Component({
  selector: 'app-continue-with-email-dialog',
  templateUrl: './continue-with-email-dialog.component.html',
  styleUrls: ['./continue-with-email-dialog.component.scss']
})
export class ContinueWithEmailDialogComponent implements OnInit {

  email:any

  constructor( private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<ContinueWithEmailDialogComponent>
 
  ) { }

  ngOnInit(): void {
   
  }
  close(){
    this.dialogRef.close()
  }

  continueWithMail(){
   

  }



  openDialog(){

    let email = {
      email:this.email
    }
    this.spinner.show()

    this.service.postRequest(ApiUrl.emailSendOtp, email).subscribe((res:any)=>{
      console.log(res)
      this.spinner.hide()
      if(res.success){

        this.toastr.success(res.message)
        this.dialogRef.close()
        this.dialog.open(VerifyEmailComponent,{
          // height : '70vh',
          data:res.data,
          width:'50vh',
          autoFocus: false
       })
      }else {
        this.spinner.hide()
        this.toastr.error(res.message)
      }

    })


   
  }

}
