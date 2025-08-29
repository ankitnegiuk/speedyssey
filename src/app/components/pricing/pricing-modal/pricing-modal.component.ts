import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { EditPriceDialogComponent } from '../edit-price-dialog/edit-price-dialog.component';
import { PasswordProtectDialogComponent } from '../password-protect-dialog/password-protect-dialog.component';

@Component({
  selector: 'app-pricing-modal',
  templateUrl: './pricing-modal.component.html',
  styleUrls: ['./pricing-modal.component.scss']
})
export class PricingModalComponent implements OnInit {

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    this.getPricing()
  }

  disable: boolean = true
  editClick: any = 'false'
  priceArr: any
  adminType: any

  catA: any = []
  catB: any = []
  catC: any = []



  getPricing() {
    // pricing
    this.service.getRequest(ApiUrl.pricing).subscribe((res: any) => {

      this.priceArr = res.data
      this.catA = res.data[0]
      this.catB = res.data[1]
      this.catC = res.data[2]
      this.spinner.hide()

    })
  }

  editAlert() {
    if (this.adminType.adminType == 0) {
      this.toastr.error('Please Verify Your Password')
    } else {
      this.toastr.error('You are not authorized to edit price modal')
    }
  }


  editPricing() {
    if (this.adminType.adminType == 0) {
      this.dialog.open(EditPriceDialogComponent, {
        height: '90vh',
        width: '85vw',
        autoFocus: false,
        data: this.priceArr
      }).afterClosed().subscribe((res: any) => {
        if (res.login == 'true') {
          this.editClick = 'true'
          this.getPricing()
        }
      })
    }
    else {
      this.toastr.error('You are not authorized to edit price modal')
    }
  }

  openDialog() {
    if (this.adminType.adminType == 0) {
      let dialogRef = this.dialog.open(PasswordProtectDialogComponent, {
        autoFocus: false,
      })
      dialogRef.afterClosed().subscribe(result => {
        if (result.index == 1) {
          this.editClick = 'true'
        }
      });

    } else {
      this.toastr.error('You are not authorized to edit price modal')
    }
  }

}
