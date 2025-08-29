import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { PaymentCompletedComponent } from '../../corporate-account/corporate-account/payment-completed/payment-completed.component';

@Component({
  selector: 'app-create-promo',
  templateUrl: './create-promo.component.html',
  styleUrls: ['./create-promo.component.scss']
})
export class CreatePromoComponent implements OnInit {

  constructor(
    private dialogRef: MatDialogRef<CreatePromoComponent>,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    @Inject(MAT_DIALOG_DATA) public data: any,

  ) { }

  ngOnInit(): void {
    console.log(this.data)
  }

  closeDialog() {
    this.dialogRef.close()
  }


  createPromo(val: any) {
    if (val.singleUse == true) {
      val.singleUse = 1
    } else {
      val.singleUse = 0
    }

    this.service.postRequest(ApiUrl.createPromo, val).subscribe((res: any) => {
      console.log(res)
      this.spinner.hide()
      this.toastr.success(res.message)
      this.dialogRef.close()
    })


  }

  editPromo(val: any) {

    if (val.singleUse == true) {
      val.singleUse = 1
    } else {
      val.singleUse = 0
    }


    this.service.putRequest(ApiUrl.editPromo + this.data._id, val).subscribe((res: any) => {
      console.log(res)
      this.spinner.hide()
      this.toastr.success(res.message)
      this.dialogRef.close()
    })


  }

  openDialog() {
    this.dialog.open(PaymentCompletedComponent, {
      height: '95vh',
      width: '35vw',
      autoFocus: false
    })
  }

}
