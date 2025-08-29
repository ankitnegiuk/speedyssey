import { Component, OnInit ,Inject} from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiUrl } from 'src/app/services/apiUrl';
import { ApiService } from 'src/app/services/api.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-transaction-history',
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.scss']
})
export class TransactionHistoryComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<TransactionHistoryComponent>,
    private service : ApiService,
    private spinner : NgxSpinnerService
  ) { }
   
  walletArr:any
  orderHistoryArr:any

  ngOnInit(): void {
    this.spinner.show()
    this.getTransactionHistory()
  }

  getTransactionHistory(){
      this.service.getRequest(ApiUrl.walletTransactionHistory + this.data._id).subscribe((res:any)=>{
      this.walletArr = res.data
      this.orderHistoryArr = res.orders
      this.spinner.hide()
    })
  }
  

}
