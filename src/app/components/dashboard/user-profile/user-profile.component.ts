import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent implements OnInit {
  panelOpenState = false;
  activeCard: number = 0
  id: any
  data: any = []

  imageUrl = environment.imageUrl

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService) { }

  ngOnInit(): void {
    this.spinner.show()

    const date = new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();
    // This arrangement can be altered based on how we want the date's format to appear.
    let currentDate = `${day}-${month}-${year}`;
    console.log(currentDate); // eg. of date format :- "17-6-2022"
    this.startDate = currentDate;
    this.endDate = currentDate;

    this.dateRange = [date, date];
    console.log(this.dateRange)
    this.getTransationHistory();
    this.id = this.route.snapshot.paramMap.get("id");
    this.getCleint()
  }

  getCleint() {
    this.service.getRequest(ApiUrl.clientById + this.id).subscribe((res: any) => {
      this.data = res.data
      this.spinner.hide()
    })
  }


  cardColor() {
    this.activeCard = 1
  }
  cardColor2() {
    this.activeCard = 0
  }

  goback() {
    this.router.navigate(['/dashboard/ordercomponent/2/1/1'])
  }

  // date range picker
  dateRange: any;
  startDate: any;
  endDate: any;
  transactionHistory: any[] = [];
  dateSearchFilter(daterange: any) {
    this.dateRange = daterange
    console.log(this.dateRange);
    this.startDate = new Date(this.dateRange[0]).toISOString().slice(0, 10);
    this.endDate = new Date(this.dateRange[1]).toISOString().slice(0, 10);
    console.log(this.startDate)
    console.log(this.endDate)
    this.getTransationHistory();
  }

  getTransationHistory() {
    var obj = {
      firstDate: this.startDate,
      secondDate: this.endDate,
      id: this.id
    }

    this.service.postRequest(ApiUrl.clientOrderHistory, obj).subscribe((res: any) => {
      this.transactionHistory = res.data;
      console.log(this.transactionHistory)
      this.spinner.hide()
    })
  }

  resetDateFilter() {
    this.startDate = new Date();
    this.endDate = new Date();


    this.dateRange = [this.startDate, this.endDate];

    this.getTransationHistory();
  }

}
