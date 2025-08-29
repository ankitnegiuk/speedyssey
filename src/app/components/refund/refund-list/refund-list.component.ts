import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import { MapsAPILoader } from '@agm/core';
import { NgForm } from '@angular/forms';
declare var $: any;

@Component({
  selector: 'app-refund-list',
  templateUrl: './refund-list.component.html',
  styleUrls: ['./refund-list.component.scss'],
})
export class RefundListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatPaginator) paginator: any = MatPaginator;

  btnType: number = 1;
  imgUrl: any;
  rowData: any;
  failedCount: number = 0;
  pickUpFailedCount: number = 0;
  completeCount: number = 0;
  loading: any = false;
  myColorVaraible1: any = 'white';
  myColorVaraible2: any = '#EE832C';
  data: any = [];
  failedData: any = [];

  displayedColumns: string[] = [
    'orderNumber',
    'deliveryPartner',
    'endUser',
    'mobileNumber',
    'emailAddress',
  ];
  dataSource = new MatTableDataSource<any>([]);

  FailedDataSource = new MatTableDataSource<any>([]);

  // filters
  searchValue: any;
  refundContactData: any;
  calculateAmount: any;

  // refund contact
  distance: number;
  priceArr: any;
  category: void;
  amount: any;
  finalAmount: number;

  checkedd: boolean = false;
  checked1: boolean = false;
  checked3: boolean = false;
  currency = 'CAD';

  checkboxes: any;
  checkbox: any;
  selectedCheckBox: any;
  processCompleteData: any;
  orderDetails: any;
  barCodeValue: string;
  dpHoldProcessData: any;
  fdProcessSuccessData: any;
  customerId: any;
  cardDetails: any;
  newOrderNo: any;
  distanceText: string;
  calculatedCost: number;
  distanceInKm: number;
  timeInMin: number;

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private mapsAPILoader: MapsAPILoader
  ) { }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show();
    this.imgUrl = environment.imageUrl;
    this.getFailedDeliveryJobs();
    this.getFailedPickUp();
    this.selectOptions(2);
    this.service.getRequest(ApiUrl.pricing).subscribe((res: any) => {
      this.priceArr = res.data;
    });

    // process complete
    this.orderDetails = JSON.parse(localStorage.getItem('orderDetails'));
    let obj = {
      orderId: this.orderDetails?.orderId?._id,
    };

    this.barCodeValue = JSON.stringify(obj);
  }

  changeTab(index: any) {
    this.btnType = index;
    // if (index == 3) {
    //   this.getFailedPickUp();
    // } else if (index == 1) {
    //   this.getFailedDeliveryJobs();
    // }
  }

  getFailedDeliveryJobs() {
    this.spinner.show();
    this.service.getRequest(ApiUrl.failedrefund).subscribe((res: any) => {
      console.log(res, 'failed Refund');
      this.data = res.data;
      this.dataSource.data = res.data;
      this.failedCount = res.failedCount;
      this.completeCount = res.completeCount;
      if (res) {
        this.loading = true;
      }
      this.spinner.hide();
    });
  }

  getFailedPickUp() {
    this.spinner.show();
    this.service.getRequest(ApiUrl.getFailedPickup).subscribe((res: any) => {
      console.log(res, 'failed Pick up');
      this.failedData = res.data;
      this.FailedDataSource.data = res.data;
      this.pickUpFailedCount = res?.total;
      // this.failedCount = res.failedCount;
      // this.completeCount = res.completeCount;
      if (res) {
        this.loading = true;
      }
      this.spinner.hide();
    });
  }

  openDialog(data: any) {
    this.refundContactData = data;
    this.calculateAmount = data?.dropOff;

    this.customerId = this.calculateAmount?.order?.customerId;

    this.calculateDistance(
      this.calculateAmount?.latitude,
      this.calculateAmount?.longitude,
      this.calculateAmount?.order?.pickUp?.latitude,
      this.calculateAmount?.order?.pickUp?.longitude
    );
    this.checkedd = false;
    this.checked1 = false;
    this.checked3 = false;
    if (this.customerId) {
      this.spinner.show();
      this.service
        .getRequest(ApiUrl.getCustomerCards + this.customerId)
        .subscribe((res: any) => {
          this.cardDetails = res?.stripeData?.data;
          this.spinner.hide();
        });
    }
    $('#refundContact').modal('show');
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  sort1: any = 1;

  selectOptions(index: any) {
    if (index == 1) {
      this.newToOld();
      if (this.sort1 == 1) {
        this.sort1 = 0;
      } else {
        this.sort1 = 1;
      }
    } else if (index == 2) {
      this.oldToNew();
      if (this.sort1 == 2) {
        this.sort1 = 0;
      } else {
        this.sort1 = 2;
      }
    }
  }

  newToOld() {
    this.myColorVaraible2 = 'white';
    this.myColorVaraible1 = '#EE832C';
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
  }

  oldToNew() {
    this.myColorVaraible1 = 'white';
    this.myColorVaraible2 = '#EE832C';
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {
    if (this.btnType == 1) {
      this.dataSource.data = this.data.filter((x: any) => {
        // console.log(this.dataSource.data);

        // console.log(this.filterKey);
        if (this.filterKey != 0 && this.searchValue) {
          var searchValue = this.searchValue.trim().toLowerCase();
          if (
            this.filterKey == 1 &&
            x?.dropOff?.orderNo?.trim().toLowerCase().indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 2 &&
            x?.dropOff?.dp?.name.trim().toLowerCase().indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 3 &&
            x?.explanation.trim().toLowerCase().indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 4 &&
            x.dropOff.order.enduser.name
              .trim()
              .toLowerCase()
              .indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 5 &&
            parseInt(x.dropOff.order.enduser.phone)
              .toString()
              .trim()
              .indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 6 &&
            x.dropOff.order.enduser.email
              .trim()
              .toLowerCase()
              .indexOf(searchValue) == -1
          )
            return false;
        } else if (this.searchValue) {
          var searchValue = this.searchValue.trim().toLowerCase();
          if (
            x?.dropOff?.orderNo?.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
            x?.dropOff?.dp?.name.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
            x?.explanation?.trim().toLowerCase().indexOf(searchValue) == -1 &&
            x?.dropOff?.order?.enduser?.name
              .trim()
              .toLowerCase()
              .indexOf(searchValue) == -1 &&
            parseInt(x.dropOff.order.enduser.phone)
              .toString()
              .trim()
              .indexOf(searchValue) == -1 &&
            x.dropOff.order.enduser.email
              .trim()
              .toLowerCase()
              .indexOf(searchValue) == -1
          )
            return false;
        }
        return true;
      });
    } else if (this.btnType == 3) {
      this.FailedDataSource.data = this.failedData.filter((x: any) => {
        if (this.filterKey != 0 && this.searchValue) {
          var searchValue = this.searchValue.trim().toLowerCase();
          if (
            this.filterKey == 1 &&
            x?.orderNo?.trim().toLowerCase().indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 2 &&
            x?.dp?.name.trim().toLowerCase().indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 3 &&
            x?.explanation?.trim().toLowerCase().indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 4 &&
            x?.order?.enduser?.name.trim().toLowerCase().indexOf(searchValue) ==
            -1
          )
            return false;
          else if (
            this.filterKey == 5 &&
            parseInt(x?.order?.enduser?.phone)
              .toString()
              .trim()
              .indexOf(searchValue) == -1
          )
            return false;
          else if (
            this.filterKey == 6 &&
            x?.order?.enduser?.email
              .trim()
              .toLowerCase()
              .indexOf(searchValue) == -1
          )
            return false;
        } else if (this.searchValue) {
          var searchValue = this.searchValue.trim().toLowerCase();
          if (
            x?.orderNo?.trim().toLowerCase().indexOf(searchValue) == -1 &&
            x?.dp?.name.trim().toLowerCase().indexOf(searchValue) == -1 &&
            x?.order?.enduser?.name.trim().toLowerCase().indexOf(searchValue) ==
            -1 &&
            parseInt(x?.order?.enduser?.phone)
              .toString()
              .trim()
              .indexOf(searchValue) == -1 &&
            x?.order?.enduser?.email
              .trim()
              .toLowerCase()
              .indexOf(searchValue) == -1
          )
            return false;
        }
        return true;
      });
    }
  }

  // filter function
  filterKey: any;
  name: any;

  filter(val: any) {
    this.name = val;
    this.filterKey = val;
    this.applyFilter();
  }

  // refund contact
  // calculate amount
  getCost(distance: number, duration: number, object: any) {
    if (distance == 0) {
      distance = 1;
    }
    if (duration == 0) {
      duration = 1;
    }
    this.calculatedCost = 0;
    let distanceInKm = distance / 1000;
    this.distanceInKm = distanceInKm;

    let timeInMin = Math.round(duration / 60);
    this.timeInMin = timeInMin;
    let labour: any =
      timeInMin <= 5
        ? 0
        : (timeInMin - 5) * (object.extraMin ? parseFloat(object.extraMin) : 0);
    let oneToTwentyFare = object.oneTwenty ? parseFloat(object.oneTwenty) : 0;
    let upToFiftyFare = object.twentyFifty ? parseFloat(object.twentyFifty) : 0;
    let upToHundredFare = object.fiftyHundred
      ? parseFloat(object.fiftyHundred)
      : 0;
    let aboveHundredFare = object.maxHundred
      ? parseFloat(object.maxHundred)
      : 0;

    if (distanceInKm > 0 && distanceInKm <= 20) {
      this.calculatedCost = Math.round(oneToTwentyFare + labour);
      if (this.calculatedCost < 0) {
        this.calculatedCost = 0;
      }
    } else if (distanceInKm > 20 && distanceInKm <= 50) {
      this.calculatedCost = Math.round(
        oneToTwentyFare + (distanceInKm - 20) * upToFiftyFare
      );
      if (this.calculatedCost < 0) {
        this.calculatedCost = 0;
      }
    } else if (distanceInKm > 50 && distanceInKm <= 100) {
      this.calculatedCost = Math.round(
        oneToTwentyFare +
        30 * upToFiftyFare +
        (distanceInKm - 50) * upToHundredFare
      );
      if (this.calculatedCost < 0) {
        this.calculatedCost = 0;
      }
    } else {
      this.calculatedCost = Math.round(
        oneToTwentyFare +
        30 * upToFiftyFare +
        50 * upToHundredFare +
        (distanceInKm - 100) * aboveHundredFare
      );
      if (this.calculatedCost < 0) {
        this.calculatedCost = 0;
      }
    }
  }

  calculateDistance(lat1, lon1, lat2, lon2) {
    this.mapsAPILoader.load().then(() => {
      const origin = new google.maps.LatLng(lat1, lon1);
      const destination = new google.maps.LatLng(lat2, lon2);

      const service = new google.maps.DistanceMatrixService();
      service.getDistanceMatrix(
        {
          origins: [origin],
          destinations: [destination],
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (response, status) => {
          if (status === google.maps.DistanceMatrixStatus.OK) {
            this.distanceText = response.rows[0].elements[0].distance.text;
            let distance = response.rows[0].elements[0].distance.value;
            let duration = response.rows[0].elements[0].duration.value;
            let object = this.priceArr.find(
              (i: any) => i._id === this.calculateAmount?.order?.vehicleType
            );

            this.getCost(distance, duration, object);
          }
        }
      );
    });
  }

  selectInput(index: any, e: any) {
    if (index == 1) {
      this.checkedd = !this.checkedd;
      this.checked1 = false;
      this.checked3 = false;
    }
    if (index == 2) {
      this.checked1 = !this.checked1;
      this.checkedd = false;
      this.checked3 = false;
    }
    if (index == 3) {
      this.checked3 = !this.checked3;
      this.checked1 = false;
      this.checkedd = false;
    }
    if (e.target.checked == true) {
      this.selectedCheckBox = index;
    } else {
      this.selectedCheckBox = 1;
    }
  }

  processCompleteDialog(formdata: any, formData: NgForm) {
    formdata.orderId = this.refundContactData?.orderId;
    formdata.customerId = this.refundContactData?.dropOff?.order?.customerId;
    formdata.deliveryPartnerId = this.refundContactData?.deliveryPartnerId;
    formdata.failedId = this.refundContactData?._id;

    if (this.selectedCheckBox == 1) {
      $('#refundContact').modal('hide');
      formdata.type = 1;
      this.service
        .postRequest(ApiUrl.refundstatus, formdata)
        .subscribe((res: any) => {
          localStorage.setItem('orderDetails', JSON.stringify(res.order));

          this.toastr.success(res.message);
        });

      this.processCompleteData = formdata;
      $('#processComplete').modal('show');
      formData.resetForm();
      this.checkedd = false;
    } else if (this.selectedCheckBox == 2) {
      $('#refundContact').modal('hide');
      formdata.type = 2;
      let cardDetails = {
        amount: formdata?.amount,
        customer: formdata?.paymentMethod.customer,
        source: formdata?.paymentMethod.id,
        currency: 'cad',
      };
      delete formdata.paymentMethod;
      this.service
        .postRequest(
          ApiUrl.refundstatus,
          Object.assign({}, cardDetails, formdata)
        )
        .subscribe((res: any) => {
          console.log(res, 'type2');

          this.newOrderNo = res.newOrderNo;
          this.toastr.success(res.message);
        });

      this.fdProcessSuccessData = this.refundContactData?.dropOff?.orderNo;
      $('#processCompleteFd').modal('show');
      formData.resetForm();
      this.checked1 = false;
    } else if (this.selectedCheckBox == 3) {
      $('#refundContact').modal('hide');
      formdata.type = 3;
      let cardDetails = {
        amount: formdata?.amount,
        customer: formdata?.paymentMethod.customer,
        source: formdata?.paymentMethod.id,
        currency: 'cad',
      };
      delete formdata.paymentMethod;
      this.spinner.show()
      this.service.postRequest(ApiUrl.refundstatus, Object.assign({}, cardDetails, formdata)).subscribe((res: any) => {
        this.spinner.hide()

        console.log(res, 'type 3');
        this.newOrderNo = res.newOrderNo;
        this.toastr.success(res.message);
        this.dpHoldProcessData = formdata;
        $('#dpHoldProcess').modal('show');
        formData.resetForm();
        this.checked3 = false;
      });

    } else {
      this.toastr.error('Select CheckBox First');
    }
  }

  confirmatiomDialog() {
    $('#processComplete').modal('hide');

    $('#refundSuccess').modal('show');
  }

  reload(key: string) {
    if (key == 'refund') {
      $('#refundSuccess').modal('hide');
      location.reload();
    } else if (key == 'process') {
      $('#processComplete').modal('hide');
      location.reload();
    } else if (key == 'hold') {
      $('#dpHoldProcess').modal('hide');
      location.reload();
    }
  }
}
