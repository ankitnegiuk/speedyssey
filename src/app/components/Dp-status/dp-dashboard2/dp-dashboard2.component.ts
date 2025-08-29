import {
  AfterViewInit,
  Component,
  Inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { DpInfoComponent } from '../../dashboard/delivery-Partner/dp-info/dp-info.component';
import { ApiService } from 'src/app/services/api.service';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { SocketService } from 'src/app/services/socket/socket.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { MatStepper } from '@angular/material/stepper';
import { ImageDialogComponent } from '../../image-dialog/image-dialog.component';
import { OrderImageDialogComponent } from '../../order-image-dialog/order-image-dialog.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-dp-dashboard2',
  templateUrl: './dp-dashboard2.component.html',
  styleUrls: ['./dp-dashboard2.component.scss'],
})
export class DpDashboard2Component implements OnInit {
  review: any = 0;

  @ViewChild('stepper', { static: false }) stepper: any = MatStepper;
  panelOpenState = true;
  reviews: any = 0;
  id: any;
  //  data: any = []
  orders: any;
  loading: any = false;
  dpLocation: any;

  lat: any;
  lng: any;
  origin: any = {};
  destination: any = {};
  waypoints: any;

  firstStep: any = false;
  secondStep: any = false;
  thirdStep: any = false;

  started: any;
  pickup: any;
  delivered: any;
  currentStep: any;
  order: any;
  imageUrl = environment.imageUrl;

  pickupRemarks: any;
  completedRemarks: any;
  vehicleArr: any;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<DpInfoComponent>,
    private router: Router,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    private socketService: SocketService,
    private datePipe: DatePipe
  ) {}
  customerId: any;
  customerData: any = [];
  public iconUrl = 'assets/images/logoo.png';
  activeTab: any = 0;

  ngOnInit(): void {
    console.log(this.data);
    this.order = this.data.id;
    console.log(this.order);
    this.origin = {
      lat: this.order?.orderId?.pickUp.latitude,
      lng: this.order?.orderId?.pickUp.longitude,
    };
    this.destination = { lat: this.order.latitude, lng: this.order.longitude };

    this.customerId = this.order.orderId.customerId;
    this.getCustomerById();
    this.getOrderRemarks();
    this.getVehicle();

    if (this.order.pickUpStatus == 0 && this.panelOpenState == true) {
      this.firstStep = false;
      this.secondStep = false;
      this.thirdStep = false;
      //   this.currentStep = 0
    } else if (this.order.pickUpStatus == 1 && this.panelOpenState == true) {
      this.firstStep = true;
      this.secondStep = false;
      this.thirdStep = false;
      this.currentStep = 0;
    } else if (
      this.order.pickUpStatus == 3 &&
      this.order.orderStatus != 5 &&
      this.order.orderStatus != 1 &&
      this.order.orderStatus != 2 &&
      this.panelOpenState == true
    ) {
      this.currentStep = 1;
      this.firstStep = true;
      this.secondStep = true;
    } else if (this.order.orderStatus == 5 && this.panelOpenState == true) {
      this.currentStep = 2;
      this.firstStep = true;
      this.secondStep = true;
      this.thirdStep = true;
    }
    this.stepper.selectedIndex = -1;
  }

  getReview(id: any) {
    this.service
      .getRequest(ApiUrl.dpAverageRating + id)
      .subscribe((res: any) => {
        // console.log(res);

        return res.data[0].rating ? res.data[0].rating.avgReview : 0;
      });
  }

  getVehicle() {
    this.service.getRequest(ApiUrl.pricing).subscribe((res: any) => {
      this.vehicleArr = res.data;
      let arr = this.vehicleArr.find(
        (a: any) => a._id == this.order?.deliveryPartnerId?.activeVehicle?.type
      );
      // console.log(arr);
      this.spinner.hide();
    });
  }

  imageEnlarge(img: any, allImgs: any, remarks: any) {
    // console.log(img);
    // console.log(allImgs);
    // console.log(remarks);
    var obj = {
      img: img,
      allImg: allImgs,
      remarks: remarks,
    };
    this.dialog.open(OrderImageDialogComponent, {
      height: '90vh',
      autoFocus: false,
      width: '80vw',
      data: obj,
    });
  }

  getOrderRemarks() {
    this.service
      .getRequest(ApiUrl.getOrderRemarks + this.order._id)
      .subscribe((res: any) => {
        this.pickupRemarks = res.data.find((a: any) => a.status == 1);
        this.completedRemarks = res.data.find((a: any) => a.status == 3);
      });
  }

  getCustomerById() {
    this.service
      .getRequest(ApiUrl.getCustomerById + this.customerId)
      .subscribe((res: any) => {
        this.customerData = res.data;
      });
  }

  rotationAngle: any;

  markerOptions = {
    origin: {
      infoWindow: 'origin',
      icon: this.iconUrl,
    },

    destination: {
      infoWindow: 'destination',
      icon: 'http://labs.google.com/ridefinder/images/mm_20_red.png',
    },
  };

  public renderOptions = {
    suppressMarkers: true,
  };

  i(index: any) {}

  goback() {
    this.router.navigate(['/dpstatus']);
  }

  dpInfo(id: any) {
    this.dialog.open(DpInfoComponent, {
      height: '90vh',
      width: '70vw',
      data: {
        id: id,
      },
    });
  }

  createdAtt(e: any) {
    return this.datePipe.transform(e.slice(0, 10), 'dd.MM.YYYY');
  }
}
