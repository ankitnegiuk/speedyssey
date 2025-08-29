import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr'; import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { AllDpMapComponent } from '../all-dp-map/all-dp-map.component';

@Component({
  selector: 'app-assigned-orders',
  templateUrl: './assigned-orders.component.html',
  styleUrls: ['./assigned-orders.component.scss']
})
export class AssignedOrdersComponent implements OnInit {

  index = this.service.getData();
  // @Input() item :any;
  constructor(
    public router: Router,
    public route: ActivatedRoute,
    private service: ApiService,

    private dialog: MatDialog,

    private toastr: ToastrService,
    private spinner: NgxSpinnerService,

  ) {

  }


  btnType: number = 1
  orderType: number = 1
  btnType1: number = 1

  completed: any = 0
  activelength: any = 0
  unAssignLength: any = 0
  assignlength: any = 0
  failedLength: any = 0

  getFilterValue: any


  ngOnInit(): void {
    this.route.params.subscribe(param => {
      this.btnType = Number(param.id)
      this.orderType = param.type
      this.btnType1 = param.type
      this.orders(param.index)
    })


    this.getOrders()


  }

  getFilterEvent(e: any) {
    this.getFilterValue = e
  }

  changeTab(index: number) {

    this.btnType = index

  }
  orders(index: number) {
    this.orderType = index
    this.router.navigate([`/dashboard/ordercomponent/1/1/${index}`])
    this.getFilterValue = {}
  }

  changeTab1(index: number) {
    this.btnType1 = index
  }
  assignDp() {

    this.router.navigate(['/dashboard/assigndp/' + `1`])

  }

  goback() {
    this.router.navigate(['/dashboard'])
  }

  getOrders() {
    let data = {
      status: 1
    }
    this.service.getRequest(ApiUrl.getassignedOrders).subscribe((res: any) => {
      this.assignlength = res.assignedOrder
      this.activelength = res.activeOrder
      this.unAssignLength = res.unAssignedOrder
      this.completed = res.completedOrder
      this.failedLength = res.failedOrder
    })
  }

  allDpMap() {
    this.dialog.open(AllDpMapComponent, {
      width: '80vw',
      height: '80vh',
      data: ''
    });
  }
}
