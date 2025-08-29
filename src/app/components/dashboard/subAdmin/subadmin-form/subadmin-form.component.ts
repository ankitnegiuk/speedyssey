import { ConditionalExpr } from '@angular/compiler';
import {
  Component,
  ElementRef,
  NgZone,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { MapsAPILoader } from '@agm/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-subadmin-form',
  templateUrl: './subadmin-form.component.html',
  styleUrls: ['./subadmin-form.component.scss'],
})
export class SubadminFormComponent implements OnInit {
  @ViewChild('search')
  public searchElementRef: ElementRef | any;

  address: any;

  emailPattern: any = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  passwordPattern: any = '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{6,}$';

  location: any;
  type: any = `password`;
  show: any = 'show';


  showw() {
    this.type = 'text';
    this.show = 'hide';
  }
  hide() {
    this.type = 'password';
    this.show = 'show';
  }

  constructor(
    private router: Router,
    private service: ApiService,
    private route: ActivatedRoute,
    private toastr: ToastrService,
    private mapsAPILoader: MapsAPILoader,
    private ngZone: NgZone,
    private spinner: NgxSpinnerService
  ) { }

  dashboard: any;
  dashboard1: any;
  dpRegistration1: any;
  dpRegistration2: any;
  dpOnboarding1: any;
  dpOnboarding2: any;
  dpStatus1: any;
  dpStatus2: any;
  refund1: any;
  refund2: any;
  corporateAccount1: any;
  corporateAccount2: any;
  dpCalender1: any;
  dpCalender2: any;
  payoutAppeal1: any;
  payoutAppeal2: any;
  dpWallet1: any;
  dpWallet2: any;
  pricingModel1: any;
  pricingModel2: any;
  banners1: any;
  banners2: any;
  promotions1: any;
  promotions2: any;
  review1: any;
  review2: any;
  guideline1: any;
  guideline2: any;
  support1: any;
  support2: any;
  notification1: any;
  notification2: any;

  subAdminId: any
  subadminData: any
  subAdminType: any
  adminTypee: any


  ngOnInit(): void {
    this.dashboard = true
    this.route.params.subscribe((param: any) => {
      this.subAdminId = param.id
    })
    if (this.subAdminId == 'add') {

    } else {
      this.spinner.show()
      this.getSubAdminById()
    }
    this.findAdress();
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminTypee = JSON.parse(decrypt)
  }

  getSubAdminById() {
    this.service.getRequest(ApiUrl.getSubAdminById + this.subAdminId).subscribe((res: any) => {
      this.subadminData = res.data
      let accessType = res.data.accessType

      if (res.data.adminType == 1) {
        this.subAdminType = 'Support Admin'
      }
      else if (res.data.adminType == 2) {
        this.subAdminType = 'Finance Admin'
      } else {
        this.subAdminType = 'General Admin'
      }
      this.dashboard = accessType.dashboard.read;
      this.dashboard1 = accessType.dashboard.write;

      this.dpRegistration1 = accessType.dpRegistration.read;
      this.dpRegistration2 = accessType.dpRegistration.write;

      this.dpStatus1 = accessType.dpStatus.read;
      this.dpStatus2 = accessType.dpStatus.write;

      this.dpOnboarding1 = accessType.dpOnboarding.read;
      this.dpOnboarding2 = accessType.dpOnboarding.write;

      this.refund1 = accessType.refund.read;
      this.refund2 = accessType.refund.write;

      this.corporateAccount1 = accessType.corporateAccount.read;
      this.corporateAccount2 = accessType.corporateAccount.write;

      this.dpCalender1 = accessType.dpCalender.read;
      this.dpCalender2 = accessType.dpCalender.write;

      this.payoutAppeal1 = accessType.payoutAppeal.read;
      this.payoutAppeal2 = accessType.payoutAppeal.write;

      this.dpWallet1 = accessType.dpWallet.read;
      this.dpWallet2 = accessType.dpWallet.write;

      this.pricingModel1 = accessType.pricingModel.read;
      this.pricingModel2 = accessType.pricingModel.write;

      this.banners1 = accessType.corporateAccount.read;
      this.banners2 = accessType.corporateAccount.write;

      this.promotions1 = accessType.promotions.read;
      this.promotions2 = accessType.promotions.write;

      this.review1 = accessType.reviews.read;
      this.review2 = accessType.reviews.write;

      this.guideline1 = accessType.guidelines.read;
      this.guideline2 = accessType.guidelines.write;

      this.support1 = accessType.support.read;
      this.support2 = accessType.support.write;

      this.notification1 = accessType.pushNotification.read;
      this.notification2 = accessType.pushNotification.write;

    })
    setTimeout(() => {
      this.spinner.hide()
    }, 1000);

  }

  findAdress() {
    this.mapsAPILoader.load().then(() => {
      let autocomplete = new google.maps.places.Autocomplete(
        this.searchElementRef.nativeElement
      );
      autocomplete.addListener('place_changed', () => {
        this.ngZone.run(() => {
          // some details
          let place: google.maps.places.PlaceResult = autocomplete.getPlace();
          this.address = place.formatted_address;

        });
      });
    });
  }

  goback() {
    this.router.navigate(['subadmin']);
  }

  checkValue(e: any, value: any, value1: any) {

    if (value == 'dashboard') {
      this.dashboard = e.currentTarget.checked == true;
    } else if (value == 'dpRegistration') {
      this.dpRegistration1 = e.currentTarget.checked == true;
    } else if (value == 'dpStatus') {
      this.dpStatus1 = e.currentTarget.checked == true;
    } else if (value == 'dpOnboarding') {
      this.dpOnboarding1 = e.currentTarget.checked == true;
    } else if (value == 'refund') {
      this.refund1 = e.currentTarget.checked == true;
    } else if (value == 'corporateAccount') {
      this.corporateAccount1 = e.currentTarget.checked == true;
    } else if (value == 'dpCalender') {
      this.dpCalender1 = e.currentTarget.checked == true;
    } else if (value == 'payoutAppeal') {
      this.payoutAppeal1 = e.currentTarget.checked == true;
    } else if (value == 'dpWallet') {
      this.dpWallet1 = e.currentTarget.checked == true;
    } else if (value == 'pricing') {
      this.pricingModel1 = e.currentTarget.checked == true;
    } else if (value == 'banner') {
      this.banners1 = e.currentTarget.checked == true;
    } else if (value == 'promotion') {
      this.promotions1 = e.currentTarget.checked == true;
    } else if (value == 'review') {
      this.review1 = e.currentTarget.checked == true;
    } else if (value == 'guideline') {
      this.guideline1 = e.currentTarget.checked == true;
    } else if (value == 'support') {
      this.support1 = e.currentTarget.checked == true;
    } else {
      this.notification1 = e.currentTarget.checked == true;
    }
  }

  checkValue2(e: any, value: any, value1: any) {

    if (value == 'dashboard') {
      this.dashboard1 = e.currentTarget.checked == true;

    } else if (value == 'dpRegistration') {
      this.dpRegistration1 = e.currentTarget.checked == true;
      this.dpRegistration2 = e.currentTarget.checked == true;
    } else if (value == 'dpStatus') {
      this.dpStatus1 = e.currentTarget.checked == true;
      this.dpStatus2 = e.currentTarget.checked == true;
    } else if (value == 'dpOnboarding') {
      this.dpOnboarding1 = e.currentTarget.checked == true;
      this.dpOnboarding2 = e.currentTarget.checked == true;
    } else if (value == 'refund') {
      this.refund1 = e.currentTarget.checked == true;
      this.refund2 = e.currentTarget.checked == true;
    } else if (value == 'corporateAccount') {
      this.corporateAccount1 = e.currentTarget.checked == true;
      this.corporateAccount2 = e.currentTarget.checked == true;
    } else if (value == 'dpCalender') {
      this.dpCalender1 = e.currentTarget.checked == true;
      this.dpCalender2 = e.currentTarget.checked == true;
    } else if (value == 'payoutAppeal') {
      this.payoutAppeal1 = e.currentTarget.checked == true;
      this.payoutAppeal2 = e.currentTarget.checked == true;
    } else if (value == 'dpWallet') {
      this.dpWallet1 = e.currentTarget.checked == true;
      this.dpWallet2 = e.currentTarget.checked == true;
    } else if (value == 'pricing') {
      this.pricingModel1 = e.currentTarget.checked == true;
      this.pricingModel2 = e.currentTarget.checked == true;
    } else if (value == 'banner') {
      this.banners1 = e.currentTarget.checked == true;
      this.banners2 = e.currentTarget.checked == true;
    } else if (value == 'promotion') {
      this.promotions1 = e.currentTarget.checked == true;
      this.promotions2 = e.currentTarget.checked == true;
    } else if (value == 'review') {
      this.review1 = e.currentTarget.checked == true;
      this.review2 = e.currentTarget.checked == true;
    } else if (value == 'guideline') {
      this.guideline1 = e.currentTarget.checked == true;
      this.guideline2 = e.currentTarget.checked == true;
    } else if (value == 'support') {
      this.support1 = e.currentTarget.checked == true;
      this.support2 = e.currentTarget.checked == true;
    } else {
      this.notification1 = e.currentTarget.checked == true;
      this.notification2 = e.currentTarget.checked == true;
    }
  }

  adminType: any;
  selectOptions(index: any) {
    this.adminType = index.target.value;
  }

  addSubAdmin(formdata: any) {
    // console.log(this.adminType)
    var regex1 = new RegExp('^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$')

    var regex2 = new RegExp('^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[!@#\$&*~]).{6,}$')
    console.log(formdata)
    if (this.subAdminId == 'add') {
      if (!formdata.valid) {
        if (!formdata.value.firstName) {
          this.toastr.error('First Name Required')
        }
        else if (!formdata.value.lastName) {
          this.toastr.error('Last Name Required')
        }

        else if (!formdata.value.email) {
          this.toastr.error('Email Required')
        }
        else if (!formdata.value.userName) {
          this.toastr.error('User Name Required')
        }
        else if (!formdata.value.password) {
          this.toastr.error('Password Required')
        }
        else if (!regex1.test(formdata.value.email)) {
          this.toastr.error('Please Enter Valid Email.')
        }
        else if (!regex2.test(formdata.value.password)) {
          this.toastr.error('Password must contain at least 6 characters, including Upper/Lowercase letter,Special and numbers.')
        }
      } else {
        this.spinner.show()
        let data = {
          firstName: formdata.value.firstName,
          lastName: formdata.value.lastName,
          userName: formdata.value.userName,
          // phone: formdata.phone,
          password: formdata.value.password,
          email: formdata.value.email,
          // countryCode: formdata.countryCode,
          adminType: Number(this.adminType),
          //  dob: formdata.dob,
          location: this.address,
          accessType: {
            dashboard: {
              read: this.dashboard ? this.dashboard : false,
              write: this.dashboard1 ? this.dashboard1 : false,
            },
            dpRegistration: {
              read: this.dpRegistration1 ? this.dpRegistration1 : false,
              write: this.dpRegistration2 ? this.dpRegistration2 : false,
            },
            dpOnboarding: {
              read: this.dpOnboarding1 ? this.dpOnboarding1 : false,
              write: this.dpOnboarding2 ? this.dpOnboarding2 : false,
            },
            dpStatus: {
              read: this.dpStatus1 ? this.dpStatus1 : false,
              write: this.dpStatus2 ? this.dpStatus2 : false,
            },
            refund: {
              read: this.refund1 ? this.refund1 : false,
              write: this.refund2 ? this.refund2 : false,
            },
            corporateAccount: {
              read: this.corporateAccount1 ? this.corporateAccount1 : false,
              write: this.corporateAccount2 ? this.corporateAccount2 : false,
            },
            dpCalender: {
              read: this.dpCalender1 ? this.dpCalender1 : false,
              write: this.dpCalender2 ? this.dpCalender2 : false,
            },
            payoutAppeal: {
              read: this.payoutAppeal1 ? this.payoutAppeal1 : false,
              write: this.payoutAppeal2 ? this.payoutAppeal2 : false,
            },
            dpWallet: {
              read: this.dpWallet1 ? this.dpWallet1 : false,
              write: this.dpWallet2 ? this.dpWallet2 : false,
            },
            pricingModel: {
              read: this.pricingModel1 ? this.pricingModel1 : false,
              write: this.pricingModel2 ? this.pricingModel2 : false,
            },
            banners: {
              read: this.banners1 ? this.banners1 : false,
              write: this.banners2 ? this.banners2 : false,
            },
            promotions: {
              read: this.promotions1 ? this.promotions1 : false,
              write: this.promotions2 ? this.promotions2 : false,
            },
            reviews: {
              read: this.review1 ? this.review1 : false,
              write: this.review2 ? this.review2 : false,
            },
            guidelines: {
              read: this.guideline1 ? this.guideline1 : false,
              write: this.guideline2 ? this.guideline2 : false,
            },
            support: {
              read: this.support1 ? this.support1 : false,
              write: this.support2 ? this.support2 : false,
            },
            pushNotification: {
              read: this.notification1 ? this.notification1 : false,
              write: this.notification2 ? this.notification2 : false,
            },
          },
        };
        this.service.postRequest(ApiUrl.addSubAdmin, data).subscribe((res: any) => {
          //   console.log(res);
          this.spinner.hide()
          if (res.success == true) {
            this.router.navigate(['subadmin']);
            this.toastr.success(res.message);
          } else {
            this.toastr.error(res.message);
          }
        });
      }

    } else {
      if (this.adminTypee.adminType == 0) {
        var data = {
          // adminType: Number(this.adminType),
          accessType: {
            dashboard: {
              read: this.dashboard ? this.dashboard : false,
              write: this.dashboard1 ? this.dashboard1 : false,
            },
            dpRegistration: {
              read: this.dpRegistration1 ? this.dpRegistration1 : false,
              write: this.dpRegistration2 ? this.dpRegistration2 : false,
            },
            dpOnboarding: {
              read: this.dpOnboarding1 ? this.dpOnboarding1 : false,
              write: this.dpOnboarding2 ? this.dpOnboarding2 : false,
            },
            dpStatus: {
              read: this.dpStatus1 ? this.dpStatus1 : false,
              write: this.dpStatus2 ? this.dpStatus2 : false,
            },
            refund: {
              read: this.refund1 ? this.refund1 : false,
              write: this.refund2 ? this.refund2 : false,
            },
            corporateAccount: {
              read: this.corporateAccount1 ? this.corporateAccount1 : false,
              write: this.corporateAccount2 ? this.corporateAccount2 : false,
            },
            dpCalender: {
              read: this.dpCalender1 ? this.dpCalender1 : false,
              write: this.dpCalender2 ? this.dpCalender2 : false,
            },
            payoutAppeal: {
              read: this.payoutAppeal1 ? this.payoutAppeal1 : false,
              write: this.payoutAppeal2 ? this.payoutAppeal2 : false,
            },
            dpWallet: {
              read: this.dpWallet1 ? this.dpWallet1 : false,
              write: this.dpWallet2 ? this.dpWallet2 : false,
            },
            pricingModel: {
              read: this.pricingModel1 ? this.pricingModel1 : false,
              write: this.pricingModel2 ? this.pricingModel2 : false,
            },
            banners: {
              read: this.banners1 ? this.banners1 : false,
              write: this.banners2 ? this.banners2 : false,
            },
            promotions: {
              read: this.promotions1 ? this.promotions1 : false,
              write: this.promotions2 ? this.promotions2 : false,
            },
            reviews: {
              read: this.review1 ? this.review1 : false,
              write: this.review2 ? this.review2 : false,
            },
            guidelines: {
              read: this.guideline1 ? this.guideline1 : false,
              write: this.guideline2 ? this.guideline2 : false,
            },
            support: {
              read: this.support1 ? this.support1 : false,
              write: this.support2 ? this.support2 : false,
            },
            pushNotification: {
              read: this.notification1 ? this.notification1 : false,
              write: this.notification2 ? this.notification2 : false,
            },
          },
        };
        this.service.putRequest(ApiUrl.editSubAdmin + this.subAdminId, data).subscribe((res: any) => {
          //   console.log(res);
          this.spinner.hide()
          if (res.success == true) {
            this.router.navigate(['subadmin']);
            this.toastr.success(res.message);
          } else {
            this.toastr.error(res.message);
          }
        });

      } else {
        this.toastr.error('You are not authorized to edit access type')
      }
    }
  }

}
