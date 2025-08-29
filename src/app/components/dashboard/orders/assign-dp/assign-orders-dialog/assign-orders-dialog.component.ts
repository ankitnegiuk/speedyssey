import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { MiltipleDeliveryComponent } from '../miltiple-delivery/miltiple-delivery.component';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';


@Component({
  selector: 'app-assign-orders-dialog',
  templateUrl: './assign-orders-dialog.component.html',
  styleUrls: ['./assign-orders-dialog.component.scss']
})
export class AssignOrdersDialogComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialog: MatDialog,
    public router: Router, public route: ActivatedRoute,
    private service: ApiService, private toastr: ToastrService
  ) { }

  btnType1: any

  dpName: any
  orderNo: any = []
  batchOrderNo: any
  dpid: any

  ngOnInit(): void {
    this.route.params.subscribe(param => {
      this.btnType1 = param.type
    })


    this.dpName = this.data.dpName
    this.dpid = this.data.dpid

    this.data.data.map((a: any) => {
      this.orderNo.push({
        orderno: a.orderNo
      })
    })

    this.batchOrderNo = this.data.data[0].batchOrderNo

  }

  orderId: any = []

  assignDp() {
    this.data.data.map((s: any) => {
      this.orderId.push(s.id)
    })
    var val = {
      orderId: this.orderId,
      deliveryPartnerId: this.dpid
    }
    this.service.putRequest(ApiUrl.assignOrderToDp, val).subscribe((res: any) => {
      this.toastr.success(res.message)
      this.router.navigate(['/dashboard/ordercomponent/1/1/1'])

    })
  }

  openDialog() {
    this.dialog.open(MiltipleDeliveryComponent, {
      // height : '90vh',
      width: '60vh',
      autoFocus: false
    })
  }

}
