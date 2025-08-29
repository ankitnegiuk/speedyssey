import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ReceiptComponent } from '../../receipt/receipt.component';

@Component({
  selector: 'app-return-to-admin',
  templateUrl: './return-to-admin.component.html',
  styleUrls: ['./return-to-admin.component.scss']
})
export class ReturnToAdminComponent implements OnInit {

  constructor(private dialog:MatDialog) { }

  ngOnInit(): void {
  }

  openDialog(){
    this.dialog.open(ReceiptComponent,{
      height : '90vh',
      width:'60vh', 
      autoFocus: false
   })
  }

}
