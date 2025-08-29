import { Component, OnInit } from '@angular/core';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-push-notifications',
  templateUrl: './push-notifications.component.html',
  styleUrls: ['./push-notifications.component.scss']
})
export class PushNotificationsComponent implements OnInit {

  title: any
  status: any
  description: string = ''

  history: any

  date: any
  image: any
  image1: any

  allCheck: any = false
  endUserCheck: any = false
  dpCheck: any = false

  countKey: any = 0
  totalCount: any = 800

  showEmojiPicker = false;
  adminType: any

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    this.getNotificationHistory()
  }

  removeImg() {
    this.image = null
    this.image1 = null
  }

  removefile() {
    this.file = ''
    this.file1 = ''
  }

  valueChangeCount(val: any) {
    this.countKey = val.length

  }



  toggleEmojiPicker() {
    this.showEmojiPicker = !this.showEmojiPicker;
  }

  addEmoji(event: any) {
    const { description } = this;
    const text = `${description}${event.emoji.native}`;

    this.description = text;
  }

  onFocus() {
    this.showEmojiPicker = false;
  }
  onBlur() {
  }




  onChangeValue(e: any, val: any) {
    if (e.currentTarget.checked == false) {
      this.status = ''
    }

    if (val == 0) {
      this.status = 'All'
      this.endUserCheck = e.currentTarget.checked == true;
      this.dpCheck = e.currentTarget.checked == true;
      this.allCheck = e.currentTarget.checked == true;
      if (this.allCheck = e.currentTarget.checked == true) {
        this.status = 'All'
      } else {
        this.status = ''
      }
    }
    else if (val == 1) {

      this.dpCheck = e.currentTarget.checked == true;
      if (this.dpCheck && this.endUserCheck) {
        this.allCheck = true
        this.status = 'All'
      } else {
        this.allCheck = false
        this.status = 'End User'

        if (this.dpCheck = e.currentTarget.checked == true) {
          this.status = 'All Dp'
        } else {
          if (this.endUserCheck) {
            this.status = 'End User'
          } else {
            this.status = ''
          }

        }
      }
    }
    else if (val == 2) {

      this.endUserCheck = e.currentTarget.checked == true;
      if (this.dpCheck && this.endUserCheck) {
        this.allCheck = true
        this.status = 'All'
      } else {
        this.status = 'All Dp'
        this.allCheck = false
        if (this.endUserCheck = e.currentTarget.checked == true) {
          this.status = 'End User'
        } else {
          if (this.dpCheck) {
            this.status = 'All Dp'
          } else {
            this.status = ''
          }

        }

      }
    }

  }



  public onDateChange(event: MatDatepickerInputEvent<Date>): void {
    this.date = event.value

  }

  addImage(e: any) {
    var reader = new FileReader();
    this.image1 = e.target.files[0]
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.image = reader.result
    }

  }

  file1: any
  file: any

  addFile(e: any) {
    var reader = new FileReader();
    this.file1 = e.target.files[0]
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.file = reader.result
    }


  }



  sendNotification() {
    var to: any = 0

    if (this.status == 'All Dp') {
      to = 1
    }
    else if (this.status == 'End User') {
      to = 2
    }

    var d = new Date(this.date).getDate();
    var m = new Date(this.date).getMonth();
    var y = new Date(this.date).getFullYear();
    var x = y + "-" + (m + 1) + "-" + (d + 1);

    var yx = new Date(x).toISOString();
    JSON.stringify(yx)
    var dd = yx.slice(0, 10) + "T00:00:00.000Z"

    this.date = dd;



    var formData = new FormData();
    formData.append('title', this.title)
    formData.append('to', to)
    formData.append('description', this.description)
    formData.append('date', this.date)
    formData.append('image', this.image1)
    formData.append('link', this.file1)

    if (!this.date) {
      this.toastr.info('Date is Required')
    } else if (!this.title) {
      this.toastr.info('Title is Required')
    } else {
      this.spinner.show();
      this.service.postRequest(ApiUrl.sendNotification, formData).subscribe((res: any) => {
        console.log(res)
        this.spinner.hide()
        this.toastr.success(res.message)
        this.title = '';
        this.status = '';
        this.description = '';
        this.date = '';
        this.allCheck = false;
        this.dpCheck = false;
        this.endUserCheck = false;
        this.image = '';
        this.image1 = '';
        this.file = '';
        this.file1 = '';
        this.getNotificationHistory()
        this.spinner.hide();

      })
    }


  }

  getNotificationHistory() {
    this.spinner.show()
    this.service.getRequest(ApiUrl.getNotificationHistory).subscribe((res: any) => {

      this.history = res.data
      this.spinner.hide()
    })
  }

}
