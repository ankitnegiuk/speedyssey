import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TransactionHistoryComponent } from '../../transaction-history/transaction-history.component';
import { TransferCompleteComponent } from './transfer-complete/transfer-complete.component';

@Component({
  selector: 'app-send-money',
  templateUrl: './send-money.component.html',
  styleUrls: ['./send-money.component.scss']
})
export class SendMoneyComponent implements OnInit {

  constructor(
    private dialog:MatDialog
  ) { }

  ngOnInit(): void {
  }

  openDialog(){
    this.dialog.open(TransferCompleteComponent,{
      // height : '90vh',
      width:'300px', 
      autoFocus: false
   })
   }

}
