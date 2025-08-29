import { Component, Inject, Input, OnInit } from '@angular/core';
import { MatDialog, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ReceiptComponent } from '../receipt/receipt.component';
import { ReturnToAdminComponent } from './return-to-admin/return-to-admin.component';

@Component({
  selector: 'app-miltiple-delivery',
  templateUrl: './miltiple-delivery.component.html',
  styleUrls: ['./miltiple-delivery.component.scss'],
})
export class MiltipleDeliveryComponent implements OnInit {
  constructor(
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }
  btn: any;
  ngOnInit(): void {
    console.log(this.data);
    this.btn = this.data.btnType1;
  }

  openDialog() {
    if (this.btn != 3 && this.btn != 4) {
      this.dialog.open(ReturnToAdminComponent, {
        height: '90vh',
        width: '60vh',
        autoFocus: false,
      });
    }

    if (this.btn == 4) {
      this.dialog.open(ReceiptComponent, {
        height: '90vh',
        width: '60vh',
        autoFocus: false,
      });
    }
  }
  close() {
    this.dialog.closeAll()
  }
}