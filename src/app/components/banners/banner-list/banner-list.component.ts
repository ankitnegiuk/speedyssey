import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import * as moment from 'moment';

@Component({
  selector: 'app-banner-list',
  templateUrl: './banner-list.component.html',
  styleUrls: ['./banner-list.component.scss'],
})
export class BannerListComponent implements OnInit {
  bannerExpire: boolean;
  desktopDate: any;
  bannerActive: boolean;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) {}

  adminType: any;
  fileType: any;

  ngOnInit(): void {
    let a: any = localStorage.getItem('data');
    let decrypt: any = this.service.decrypt(a);
    this.adminType = JSON.parse(decrypt);
    this.spinner.show();
    this.getBanners();
  }

  imgUrl: any = environment.imageUrl;
  desktop: any = [];
  mobile: any = [];
  loading: any = false;
  activeTab: number = 1;
  title: any = 'Banner List';

  addnew() {
    if (this.adminType.accessType.banners.write == true) {
      this.router.navigate([`addbanner/${'add'}/3`]);
    } else {
      this.toastr.error('You are not authorized to add banner');
    }
  }

  getBanners() {
    this.service.getRequest(ApiUrl.getBanners).subscribe((res: any) => {
      this.desktop = res.desktop;

      res.desktop.forEach((item) => {
        this.desktopDate = item;

        if (
          this.desktopDate?.date?.split('T')[0] >= moment().format('YYYY-MM-DD')
        ) {
          this.bannerActive = true;
        } else {
          this.bannerExpire = true;
        }
      });

      this.mobile = res.mobile;
      this.spinner.hide();
      this.loading = true;
      console.log('desktop = ', this.desktop);
      console.log('mobile = ', this.mobile);
    });
  }
  checkFile(file: any) {
    return file?.split('.').pop();
  }

  editbanner(id: any, type: any) {
    this.router.navigate([`addbanner/${id}/${type}`]);
  }

  deleteBanner(id: any) {
    this.spinner.show();
    this.service.getRequest(ApiUrl.deleteBanner + id).subscribe((res: any) => {
      this.getBanners();
      this.spinner.hide();
      this.toastr.success(res.message);
    });
  }
}
