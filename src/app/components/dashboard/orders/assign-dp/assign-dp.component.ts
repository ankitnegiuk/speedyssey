import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { AssignOrdersDialogComponent } from './assign-orders-dialog/assign-orders-dialog.component';
import { MiltipleDeliveryComponent } from './miltiple-delivery/miltiple-delivery.component';
import { ReceiptComponent } from './receipt/receipt.component';
import { Location } from '@angular/common';
import { some } from 'lodash';
@Component({
  selector: 'app-assign-dp',
  templateUrl: './assign-dp.component.html',
  styleUrls: ['./assign-dp.component.scss']
})
export class AssignDPComponent implements OnInit {


  constructor(
    private dialog: MatDialog,
    public router: Router,
    public service: ApiService,
    public route: ActivatedRoute,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private location: Location
  ) { }

  orderType: number = 2
  dpStatus: any = 1

  approvedDp: any
  selectDp: any

  select: boolean = false
  selectedOrderCheck: boolean = false
  data: any
  selectedData: any = []
  selectedOrders: any
  batchOrder: any
  vehicleType: any = []
  selectedOrderId: any
  orderId: any = []
  selectedVehicle: any = []
  vehicleArr: any

  btnType1: number = 0
  selVehicle: any

  ngOnInit(): void {
    this.spinner.show()
    this.orderData()
    this.selectStatus(1)
    this.getVehicle()
    this.unAssigOrders()
    this.route.params.subscribe(param => {
      this.btnType1 = param.type
    })
    this.service.getRequest(ApiUrl.getOrderById + this.selectedOrders[0].id).subscribe((res: any) => {
      this.selectedData = [res.data]
      this.spinner.hide()
    })
  }


  getVehicle() {
    this.service.getRequest(ApiUrl.pricing).subscribe((res: any) => {
      this.vehicleArr = res.data
      this.spinner.hide()
    })
  }

  selectVehicle(e: any) {
    if (this.orders.length) {
      let vehicle = this.selectDp.filter((a: any) => a?.activeVehicle?.type == e)
      this.approvedDp = vehicle
    } else {
      this.toastr.error("Please select order")
    }
  }

  orderData() {
    this.selectedOrders = JSON.parse(localStorage.getItem('selectedOrders')!)
    console.log(this.selectedOrders)
    let index: any
    // this.selectedVehicle = this.selectedOrders[0].vehicleType
    this.batchOrder = JSON.parse(localStorage.getItem('selectedOrders')!)
    console.log(this.selectedOrders)
  }

  goback() {
    // this.router.navigate(['/dashboard/ordercomponent/1/1/1'])
    this.location.back()
  }


  openDialog() {
    this.dialog.open(MiltipleDeliveryComponent, {
      //  height: '505px',
      width: '400px',
    })

  }
  openDialog2() {
    this.dialog.open(MiltipleDeliveryComponent, {
      data: {
        btnType1: 4
      },
      width: '400px',
    })

  }




  selectStatus(e: any) {
    this.selVehicle = ''
    if (e == '1') {
      this.dpStatus = e
      this.spinner.show()
      this.getOnlineDp()
    } else {
      this.dpStatus = e
      this.spinner.show()
      this.getOfflineDp()
    }
  }

  unAssigOrders() {
    this.service.getRequest(ApiUrl.getunAssignedorder).subscribe((res: any) => {
      this.data = res.data
      this.spinner.hide()
    })
  }


  batchValue: any = false

  onBatchChange(e: any) {
    this.spinner.show()
    this.batchValue = true
    this.orders = []
    this.orderId = []
    this.selectedVehicle = []
    this.selectedOrderCheck = true
    this.orderData()
    var val = {
      batchOrderNo: e.value
    }
    var a: any = []
    this.service.postRequest(ApiUrl.getOrderByBatchOrder, val).subscribe((ress: any) => {

      this.selectedData = ress.data
      ress.data.map((res: any) => {
        a.push({ id: res._id, orderNo: res.orderNo, batchOrderNo: res.orderId.batchOrderNo, vehicleType: res.orderId.vehicleType })
      })
      this.spinner.hide()
      console.log(ress.data[0].orderId.vehicleType)
      let vehiclee = this.vehicleArr.find((a: any) => a._id == ress.data[0].orderId.vehicleType)
      // console.log(vehiclee)
      this.selectedVehicle.push(vehiclee)
      console.log(this.selectedVehicle)
    })

    this.selectedOrders = a
    this.orders = a
    console.log(this.selectedVehicle)
  }


  deliveryPartnerId: any
  dpname: any

  onDpChange(e: any) {
    this.deliveryPartnerId = e.value.id
    this.dpname = e.value.dpName
  }


  orders: any = []


  checkValue(e: any, id: any, orderNo: any, batchOrderNo: any, vehicleType: any) {
    console.log(vehicleType)
    if (this.batchValue == false) {
      if (e.currentTarget.checked == true) {
        this.service.getRequest(ApiUrl.getOrderById + id).subscribe((res: any) => {
          this.selectedData = [res.data]
          this.spinner.hide()
        })

        this.orders.push({ id: id, orderNo: orderNo, batchOrderNo: batchOrderNo, vehicleType: vehicleType })
        let vehicle = this.vehicleArr.find((a: any) => a._id == vehicleType)
        console.log(this.selectedVehicle)
        if (this.selectedVehicle != undefined) {
          var index = this.selectedVehicle.findIndex((item: any) => {
            if (item != undefined) {
              item._id == vehicleType
            }
          })
        }
        if (index > -1) {
          //W  this.selectedVehicle.splice(index, 1)
        } else {
          this.selectedVehicle.push(vehicle)
          console.log(this.selectedVehicle)
        }

        if (this.selectedOrders.length == this.orders.length) {
          this.select = e.currentTarget.checked == true
          this.selectedOrderCheck = e.currentTarget.checked == true
        } else {
          this.select = e.currentTarget.checked == false
        }
      }

      else if (e.currentTarget.checked == false) {
        var index = this.orders.findIndex((item: any) => item.id == id)
        this.orders.splice(index, 1)
        this.selectedVehicle.splice(index, 1)
        this.select = false

      }
    }
  }


  selectAll(e: any) {
    if (e.currentTarget.checked == true) {
      this.select = e.currentTarget.checked == true
      this.selectedOrderCheck = e.currentTarget.checked == true
      this.orders = []
      this.selectedOrders.map((a: any) => {
        this.orders.push({ id: a.id, orderNo: a.orderNo, batchOrderNo: a.batchOrderNo, vehicleType: a.vehicleType })
        let vehicle = this.vehicleArr.find((b: any) => b._id == a.vehicleType)
        if (vehicle) {
          var index = this.selectedVehicle.findIndex((item: any) => item._id == a.vehicleType)
          //    var index = this.selectedVehicle.findIndex((item: any) => item._id == vehicleType) 
          if (index > -1) {
            //   this.selectedVehicle.splice(index, 1)
          } else {
            this.selectedVehicle.push(vehicle)
          }
        }
      })

      if (this.selectedOrders.length == this.orders.length) {
        this.select = true
        this.selectedOrderCheck = true
      } else {
        this.select = false

      }
    } else {
      this.orders = []
      this.selectedVehicle = []
      this.selectedOrderCheck = false
    }


  }

  getOnlineDp() {
    this.service.getRequest(ApiUrl.getonlineDp).subscribe((res: any) => {
      this.selectDp = res.data
      // this.approvedDp = res.data
      this.spinner.hide()
    })
  }

  getOfflineDp() {
    this.service.getRequest(ApiUrl.getofflineDp).subscribe((res: any) => {
      this.selectDp = res.data
      // this.approvedDp = res.data
      this.spinner.hide()
    })
  }

  assignOrders() {
    this.orderId = [];
    this.orders.map((a: any) => {
      this.orderId.push(a.id)
    })
    console.log(this.orderId)


    let dpp = this.approvedDp.find((a: any) => a._id == this.deliveryPartnerId)
    let vehiclee = this.vehicleArr.find((b: any) => b._id == dpp?.activeVehicle?.type)
    console.log(vehiclee)
    console.log(vehiclee.type)
    console.log(this.selectedVehicle)
    var aa: any = {}
    if (vehiclee) {
      if (vehiclee.type == 'Footer Bicycle') {
        aa = this.selectedVehicle.filter((x: any) => {
          if (x.type == 'Footer Bicycle') {
            return x;
          }
        })
      }
      else if (vehiclee.type == 'Car/Passenger Van') {
        aa = this.selectedVehicle.filter((x: any) => {
          if (x.type == 'Footer Bicycle' || x.type == 'Car/Passenger Van') {
            return x;
          }
        })
      } else if (vehiclee.type == 'Cargo Van') {

        aa = this.selectedVehicle.filter((x: any) => {
          if (x.type == 'Footer Bicycle' || x.type == 'Car/Passenger Van' || x.type == 'Cargo Van') {
            return x;
          }
        })
      }
    }

    if (aa == undefined || aa.length == 0) {
      this.toastr.error('Delivery Partner has not compatible vehicle for these  order delivery')
    } else {
      if (aa.length == 1) {
        var item: any;
        this.orders = this.orders.filter((x: any) => {
          item++;
          if (x.vehicleType.indexOf(aa[0]._id) >= 0) {

            return x;
          }

        })

      } else if (aa.length == 2) {
        var item: any;
        this.orders = this.orders.filter((x: any) => {
          item++;
          if (x.vehicleType.indexOf(aa[0]._id) >= 0 || x.vehicleType.indexOf(aa[1]._id) >= 0) {

            return x;
          }

        })

      } else if (aa.length == 3) {
        var item: any;
        this.orders = this.orders.filter((x: any) => {
          item++;
          if (x.vehicleType.indexOf(aa[0]._id) >= 0 || x.vehicleType.indexOf(aa[1]._id) >= 0 || x.vehicleType.indexOf(aa[2]._id) >= 0) {

            return x;
          }

        })

      }



      var ordersId: any[] = [];
      this.orders.map((x: any) => {
        ordersId.push(x.id)
      })

      var data;
      if (ordersId.length == this.orders.length) {
        data = {
          orderId: ordersId,
          deliveryPartnerId: this.deliveryPartnerId
        }
      }

      var localData = JSON.parse(localStorage.getItem('selectedOrders')!)
      var selectedOrders = localData.filter((x: any) => {
        return !this.orders.some((x2: any) => {

          if (x.id === x2.id) {

          }
          return x.id === x2.id; // return the ones with equal id
        });
      })



      if (this.deliveryPartnerId && this.orders.length) {

        if (this.btnType1 == 1) {
          if (this.batchValue) {
            this.dialog.open(AssignOrdersDialogComponent, {
              // height: '505px',
              width: '450px',
              data: {
                data: this.orders,
                dpName: this.dpname,
                dpid: this.deliveryPartnerId
              }
            });
          }
          else {
            // alert("stopped for testing purpose");
            // return

            this.service.putRequest(ApiUrl.assignOrderToDp, data).subscribe((res: any) => {
              this.toastr.success(res.message)
              // this.router.navigate(['/dashboard/ordercomponent/1/1/1'])

              var localData = JSON.parse(localStorage.getItem('selectedOrders')!)
              var selectedOrders = localData.filter((x: any) => {
                return !this.orders.some((x2: any) => {
                  console.log(x)
                  console.log(x2)
                  return x.id === x2.id; // return the ones with equal id
                });
              })

              this.selectedOrders = selectedOrders;
              if (selectedOrders.length) {
                localStorage.removeItem('selectedOrders');
                localStorage.setItem('selectedOrders', JSON.stringify(this.selectedOrders));
                this.select = false;
                this.selectedOrderCheck = false;
                this.selVehicle = '';
                this.approvedDp = [];
                window.location.reload();
              } else {
                this.router.navigate(['/dashboard/ordercomponent/1/1/1'])
              }
            })
          }
        }
      }
      else {
        if (!this.deliveryPartnerId && !this.orders.length) {
          this.toastr.info("Please Select Order Or  Delivery Partner")
        }
        else if (!this.deliveryPartnerId) {
          this.toastr.info("Please Select Delivery Partner")
        }
        else if (!this.orders.length) {
          this.toastr.info("Please Select Order")
        }
      }
    }

  }




}
