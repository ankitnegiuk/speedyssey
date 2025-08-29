import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LabelLayoutComponent } from '../label-layout/label-layout.component';
import { QrCodeComponent } from '../qr-code/qr-code.component';

@Component({
  selector: 'app-payment-completed',
  templateUrl: './payment-completed.component.html',
  styleUrls: ['./payment-completed.component.scss']
})
export class PaymentCompletedComponent implements OnInit {

  constructor(private dialog:MatDialog) { }

  ngOnInit(): void {
  }

  openQR(){
    this.dialog.open(QrCodeComponent,{
      autoFocus:false,
      width:'350px'
    })
  }
  openLabel(){
    this.dialog.open(LabelLayoutComponent,{
      autoFocus:false,
      width:'350px'
   
    })
  }
}
