import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DpDashboard2Component } from '../dp-dashboard2/dp-dashboard2.component';
import { ApiService } from 'src/app/services/api.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/services/apiUrl';
import { DpInfoComponent } from '../../dashboard/delivery-Partner/dp-info/dp-info.component';
import { MatStepper } from '@angular/material/stepper';
import { SocketService } from 'src/app/services/socket/socket.service';
import { Location } from '@angular/common';
import { OrderImageDialogComponent } from '../../order-image-dialog/order-image-dialog.component';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-dp-dashboard',
  templateUrl: './dp-dashboard.component.html',
  styleUrls: ['./dp-dashboard.component.scss']
})
export class DpDashboardComponent implements OnInit {

  @ViewChild("stepper", { static: false }) stepper: any = MatStepper;
  @ViewChild("panel", { static: false }) panel: any;

  panelOpenState = false;
  reviews: any = 0
  id: any
  data: any = []
  orders: any
  loading: any = false
  dpLocation: any

  lat: any
  lng: any
  origin: any = {}
  destination: any = {}
  waypoints: any

  firstStep: any = false
  secondStep: any = false
  thirdStep: any = false


  started: any
  pickup: any
  delivered: any
  currentStep: any
  orderStatus: any
  closeTab: boolean = false

  imageUrl = environment.imageUrl

  pickupRemarks: any
  completedRemarks: any
  dpRating: any

  activeTab: number = 1
  constructor(
    private router: Router,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    private socketService: SocketService,
    private location: Location

  ) { }

  public iconUrl = "assets/images/logoo.png";



  customerId: any
  customerData: any = []
  customer: any = 0
  orderId: any
  ngOnInit(): void {

    this.socketService.connectSocket()
    this.id = this.route.snapshot.paramMap.get("id");
    let a = this.route.snapshot.paramMap.get("order")
    this.activeTab = Number(this.route.snapshot.paramMap.get("type"))

    if (a != 'orderId') this.orderId = a

    this.socketService.receivedData(this.id).subscribe((data: any) => {
      if (data) {
        this.origin = { lat: data.latitude, lng: data.longitude };
      }
    });

    this.getReview()
    this.changeTab(this.activeTab)
    //   this.activeTab = 1
  }


  onClickOrder(item: any) {
    console.log(item, "check item value ")

    // this.spinner.show()
    this.orderStatus = item
    this.getOrderRemarks()
    //console.log(item)

    if (item.pickUpStatus == 1 && this.panelOpenState == true) {
      this.firstStep = true
      this.secondStep = false
      this.thirdStep = false
      this.currentStep = 0
      this.origin = { lat: item?.startPosition.latitude ? item?.startPosition.latitude : item?.deliveryPartnerId?.geoPosition.latitude, lng: item?.startPosition?.longitude ? item?.startPosition?.longitude : item?.deliveryPartnerId.geoPosition.longitude };
      this.destination = { lat: item.orderId.pickUp.latitude, lng: item.orderId.pickUp.longitude };
    }
    else if (item.pickUpStatus == 3 && item.orderStatus != 1 && item.orderStatus != 2 && item.orderStatus != 5 && this && this.panelOpenState == true) {
      this.currentStep = 1
      this.firstStep = true
      this.secondStep = true
      this.origin = { lat: item?.startPosition?.latitude ? item?.startPosition.latitude : item?.deliveryPartnerId?.geoPosition.latitude, lng: item?.startPosition?.longitude ? item?.startPosition?.longitude : item?.deliveryPartnerId.geoPosition.longitude };
      this.destination = { lat: item.latitude, lng: item.longitude };

    }
    else if (item.orderStatus == 5 && this.panelOpenState == true) {
      this.currentStep = 2
      this.firstStep = true
      this.secondStep = true
      this.thirdStep = true
    }

    this.customerId = item.orderId.customerId
    this.getCustomerById()
    this.customer = 1


    this.socketService.receivedData(this.id).subscribe((data: any) => {
      this.origin = { lat: data.latitude ? data.latitude : item.deliveryPartnerId.geoPosition.latitude, lng: data.longitude ? data.longitude : item.deliveryPartnerId.geoPosition.longitude };

    });

    this.spinner.hide()
  }

  onClickOrder1(order: any) {
    // console.log(order)
    this.panel.close()
    // console.log('akk')
    this.dialog.open(DpDashboard2Component, {
      height: '90vh',
      width: '80vw',
      data: {
        id: order
      }
    })
    this.closeTab = false
    this.panelOpenState = false

    this.getOrderRemarks()

  }

  getReview() {
    this.service.getRequest(ApiUrl.dpAverageRating + this.id).subscribe((res: any) => {

      this.dpRating = res.data[0].rating ? res.data[0].rating.avgReview : 0

    })
  }

  imageEnlarge(img: any, allImgs: any, remarks: any) {

    var obj = {
      img: img,
      allImg: allImgs,
      remarks: remarks
    }
    this.dialog.open(OrderImageDialogComponent, {
      height: '90vh',
      autoFocus: false,
      width: '80vw',
      data: obj
    })
  }

  getOrderRemarks() {
    //console.log('orderr', this.orderStatus)
    console.log(this.orderStatus, "check orderstatus");

    this.service.getRequest(ApiUrl.getOrderRemarks + this.orderStatus._id).subscribe((res: any) => {
      //console.log(res)
      this.pickupRemarks = res?.data.find((a: any) => a.status == 1)
      this.completedRemarks = res?.data.find((a: any) => a.status == 3)
    })
  }

  getCustomerById() {
    this.service.getRequest(ApiUrl.getCustomerById + this.customerId).subscribe((res: any) => {
      this.customerData = res?.data
      console.log(res, "check customer data");

    })
  }


  rotationAngle: any

  markerOptions = {
    origin: {
      infoWindow: 'origin',
      icon: this.iconUrl,

    },

    destination: {
      infoWindow: 'destination',
      icon: 'http://labs.google.com/ridefinder/images/mm_20_red.png',
    },
  }

  public renderOptions = {
    suppressMarkers: true,
  }



  goback() {
    //   this.router.navigate(['/dpstatus'])
    this.location.back()
  }

  changeTab(index: any) {
    this.spinner.show()
    this.activeTab = index
    if (index == 1) {
      this.orders = []
      this.DpDashboard(1)  // 1 for assign orders
      this.activeTab = index
    }
    else if (index == 2) {
      //  console.log(this.orders)
      this.lat = this.dpLocation?.latitude
      this.lng = this.dpLocation?.longitude
      this.orders = []
      // this.DpDashboard(2) // 2 for  active orders
      this.getDpActiveStatus()

      this.activeTab = index
    } else if (index == 3) {
      this.orders = []
      this.DpDashboard(5) // 5 for completed Orders
      this.activeTab = index
    }
  }

  getDpActiveStatus() {
    let a = {
      id: this.id,

    }
    this.service.postRequest(ApiUrl.dpActiveStatus, a).subscribe((res: any) => {

      this.data = res.data
      this.dpLocation = res.data.geoPosition
      this.orders = res.order
      this.destination = { lat: this.orders[0]?.orderId.pickUp.latitude, lng: this.orders[0]?.orderId.pickUp.longitude }
      if (res) {
        this.loading = true
      }

      this.spinner.hide()
    })

  }

  DpDashboard(status: any) {

    this.spinner.show()
    let a = {
      id: this.id,
      status: status
    }
    this.service.postRequest(ApiUrl.dpStatusDashboard, a).subscribe((res: any) => {

      this.data = res.data
      this.dpLocation = res.data.geoPosition
      if (this.orderId) {
        this.orders = res.order.filter((a: any) => a._id == this.orderId)
      } else {
        this.orders = res.order

      }

      if (res) {
        this.loading = true
      }

      this.spinner.hide()
    })
  }


  openDialog1() {

  }

  dpInfo(id: any) {
    this.dialog.open(DpInfoComponent, {
      height: '90vh',
      width: '70vw',
      data: {
        id: id
      }

    })

  }

}


