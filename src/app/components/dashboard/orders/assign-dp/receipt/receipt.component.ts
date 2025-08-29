import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SendRecieptComponent } from './send-reciept/send-reciept.component';

@Component({
  selector: 'app-receipt',
  templateUrl: './receipt.component.html',
  styleUrls: ['./receipt.component.scss']
})
export class ReceiptComponent implements OnInit {

  constructor( private dialog : MatDialog) { }

  ngOnInit(): void {
  }

  openDialog(){
    this.dialog.open(SendRecieptComponent,{
      width:'400px'
    })
  }

}
