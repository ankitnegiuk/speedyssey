import { DatePipe } from '@angular/common';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-add-banner',
  templateUrl: './add-banner.component.html',
  styleUrls: ['./add-banner.component.scss'],
})
export class AddBannerComponent implements OnInit {
  @ViewChild('formdata', { static: false }) myForm: any = NgForm;
  @ViewChild('formdata1', { static: false }) myForm1: any = NgForm;
  defaultImg: string | ArrayBuffer;
  defaultImg1: any = '';
  defaultImage: any = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private datePipe: DatePipe
  ) {}

  desktopImage: any;
  mobileImage: any;
  bannerTitle: any = 'Banners';
  loading: any = false;
  activeTab: number = 2;

  addTitle: any = 'Add New';
  id: any;
  type: any;
  data: any;

  titlee: any = '';
  link: any = '';
  date: any = '';
  description: any = '';
  image: any = '';
  time: any = '';
  desktopImage1: any = '';
  mobileImage1: any = '';
  titlee1: any = '';
  link1: any = '';
  date1: any = '';
  description1: any = '';
  image1: any = '';
  time1: any = '';
  filetype: any = '';

  // date
  startDate: any = '';
  endDate: any = '';
  startDate2: any = '';
  endDate2: any = '';

  dateRange: any = [];
  dateRange2: any = [];

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.type = this.route.snapshot.paramMap.get('type');

    if (this.id == 'add') {
      this.addTitle = 'Add New';
    } else {
      this.spinner.show();
      this.addTitle = 'Edit Banner';
      // console.log(this.type);
      if (this.type == 2) {
        this.service
          .getRequest(ApiUrl.getBannerById + this.id)
          .subscribe((res: any) => {
            console.log(res, 'check response');
            this.dateRange2 = [res.data.startDate, res.data.endDate];
            this.data = res.data;
            this.titlee1 = res.data.title;
            this.link1 = res.data.link;
            // this.date1 = new Date(res.data.date).toISOString().split('T')[0];
            this.description1 = res.data.description;
            this.time1 = res.data.time;
            this.startDate2 = res.data.startDate;
            this.endDate2 = res.data.endDate;
            this.filetype = res.data.image.split('.').pop();
            // console.log(this.filetype);
            this.image = environment.imageUrl + res.data.image;
            this.defaultImage = environment.imageUrl + res.data.defaultImage;

            this.spinner.hide();
          });
      } else {
        this.service
          .getRequest(ApiUrl.getBannerById + this.id)
          .subscribe((res: any) => {
            console.log(res, 'check response1');
            this.dateRange = [res.data.startDate, res.data.endDate];
            this.startDate = res.data.startDate;
            this.endDate = res.data.endDate;
            this.data = res.data;
            this.titlee = res.data.title;
            this.link = res.data.link;
            // this.date = new Date(res.data.date).toISOString().split('T')[0];
            this.description = res.data.description;
            this.time = res.data.time;
            this.filetype = res.data.image.split('.').pop();
            // console.log(this.filetype);
            this.image = environment.imageUrl + res.data.image;
            // this.defaultImage = environment.imageUrl + res.data.defaultImage;
            this.spinner.hide();
          });
      }
    }
  }

  bannerlist() {
    this.router.navigate(['bannerlist']);
  }

  addDeskTopImage(e: any) {
    console.log(e.target.files[0]);
    console.log(e.target.files[0].name.split('.').pop());
    this.filetype = e.target.files[0].name.split('.').pop();
    var reader = new FileReader();
    this.desktopImage1 = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.desktopImage = reader.result;
    };
  }

  addDefaultImage(e: any) {
    var reader = new FileReader();
    this.defaultImg1 = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.defaultImg = reader.result;
    };
  }

  addMobileImage(e: any) {
    var reader = new FileReader();
    this.mobileImage1 = e.target.files[0];
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.mobileImage = reader.result;
    };
  }

  selectedFile1: any;

  onSubmitDesktop(data: any) {
    console.log(data);
    console.log('url = ', data.url.length);
    console.log('title = ', data.title.length);
    console.log('startDate = ', this.startDate.length);
    console.log('endDate = ', this.endDate.length);
    console.log('time = ', data.time.length);
    console.log('description = ', data.description.length);
    console.log('desktopImage1 = ', this.desktopImage1.length);
    if (
      data.url?.length == 0 ||
      data.title?.length == 0 ||
      this.startDate?.length == 0 ||
      this.endDate?.length == 0 ||
      data.time?.length == 0 ||
      data.description?.length == 0 ||
      (this.desktopImage1?.length == 0 && this.image?.length == 0)
    ) {
      this.toastr.error('All fields are required');
      return;
    }

    this.spinner.show();
    var formData = new FormData();

    formData.append('link', data.url),
      formData.append('title', data.title),
      // formData.append('date', data.date),
      formData.append('startDate', this.startDate),
      formData.append('endDate', this.endDate),
      formData.append('time', data.time),
      formData.append('description', data.description),
      formData.append('image', this.desktopImage1),
      // formData.append('defaultImage', this.defaultImg1),
      formData.append('versionType', '1');

    if (this.id == 'add') {
      this.service
        .postRequest(ApiUrl.AddBaner, formData)
        .subscribe((res: any) => {
          this.myForm.resetForm();
          this.spinner.hide();
          this.toastr.success(res.message);
          this.router.navigate(['bannerlist']);
        });
    } else {
      this.service
        .putRequest(ApiUrl.editBanner + this.id, formData)
        .subscribe((res: any) => {
          this.spinner.hide();
          this.toastr.success(res.message);
          this.router.navigate(['bannerlist']);
        });
    }
  }

  onSubmitMobile(data: any) {
    if (
      data.url?.length == 0 ||
      data.title?.length == 0 ||
      this.startDate2?.length == 0 ||
      this.endDate2?.length == 0 ||
      data.time?.length == 0 ||
      data.description1?.length == 0 ||
      (this.mobileImage1?.length == 0 && this.image?.length == 0)
    ) {
      this.toastr.error('All fields are required');
      return;
    }

    this.spinner.show();
    var formData = new FormData();

    formData.append('link', data.url),
      formData.append('title', data.title),
      // formData.append('date', data.date),
      formData.append('startDate', this.startDate2),
      formData.append('endDate', this.endDate2),
      formData.append('time', data.time),
      formData.append('description', data.description1),
      formData.append('image', this.mobileImage1),
      // formData.append('defaultImage', this.defaultImg1),
      formData.append('versionType', '2');

    if (this.id == 'add') {
      this.service
        .postRequest(ApiUrl.AddBaner, formData)
        .subscribe((res: any) => {
          this.myForm1.resetForm();
          this.spinner.hide();
          this.toastr.success(res.message);
          this.router.navigate(['bannerlist']);
        });
    } else {
      this.service
        .putRequest(ApiUrl.editBanner + this.id, formData)
        .subscribe((res: any) => {
          this.spinner.hide();
          this.toastr.success(res.message);
          this.router.navigate(['bannerlist']);
        });
    }
  }

  getStartAndEndDate(type: any) {
    // console.log(this.dateRange);
    // console.log(this.dateRange2);
    // date check
    if (type == 1) {
      if (this.dateRange && this.dateRange.length) {
        // converting date
        this.startDate = this.datePipe.transform(
          this.dateRange[0],
          'yyyy-MM-dd'
        );
        this.endDate = this.datePipe.transform(this.dateRange[1], 'yyyy-MM-dd');
        console.log(this.startDate + '  ' + this.endDate);
      }
    } else if (type == 2) {
      if (this.dateRange2 && this.dateRange2.length) {
        // converting date
        this.startDate2 = this.datePipe.transform(
          this.dateRange2[0],
          'yyyy-MM-dd'
        );
        this.endDate2 = this.datePipe.transform(
          this.dateRange2[1],
          'yyyy-MM-dd'
        );
        console.log(this.startDate2 + '  ' + this.endDate2);
      }
    }
  }
}
