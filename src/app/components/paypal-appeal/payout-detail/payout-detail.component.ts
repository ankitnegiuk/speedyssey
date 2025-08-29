import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2'

@Component({
  selector: 'app-payout-detail',
  templateUrl: './payout-detail.component.html',
  styleUrls: ['./payout-detail.component.scss']
})
export class PayoutDetailComponent implements OnInit {

  @ViewChild('message') myForm: any;

  payoutId: any
  inputValue: any
  messages: any
  data: any = []

  image: any
  image1: any

  imageUrl: any = environment.imageUrl

  uploadedImg: any
  adminData: any
  sendAmount: any

  constructor(private router: Router,

    public route: ActivatedRoute,
    private dialog: MatDialog,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.spinner.show()
    this.payoutId = this.route.snapshot.paramMap.get('id');
    this.getAppealById()
    let data: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(data)
    this.adminData = JSON.parse(decrypt)
  }

  clearForm() {
    this.myForm.reset();
    this.image = {}
  }


  getAppealById() {
    this.service.getRequest(ApiUrl.getAppealbyId + this.payoutId).subscribe((res: any) => {
      console.log(res, 'getAppealById')
      this.data = res.status
      this.messages = res.data
      this.inputValue = res.status.amount
      this.spinner.hide()
    })

  }

  markAsComplete() {
    this.spinner.show()
    var obj = {
      amount: this.sendAmount
    }
    console.log(obj)
    return
    this.service.postRequest(ApiUrl.markcompleteappeal + this.payoutId, obj).subscribe((res: any) => {
      console.log(res)
      if (res.success == true) {
        this.toastr.success(res.message)
        this.router.navigate(['payoutappeal'])
      }
    })
  }


  confirmComplete() {
    Swal.fire({
      title: 'Are you sure want to Confirm this Payout with this amount ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',
      confirmButtonColor: '#EE832C',
      input: 'text',
      inputLabel: 'You can change the amount ($) here. ',
      inputValue: this.inputValue,
      inputValidator: result => !result && 'You need to write something!'

    }).then((result) => {
      if (result.value) {
        this.sendAmount = result.value;
        // console.log(this.sendAmount)
        this.markAsComplete();
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        return;
      }
    });
  }

  removeImg() {
    this.image = null
    this.image1 = null
    this.uploadedImg = ''
    console.log(this.image)
    console.log(this.image1)
  }

  addImage(e: any) {
    var reader = new FileReader();
    this.image1 = e.target.files[0]
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.image = reader.result
      // console.log(this.image)
      this.uploadImg()
    }


  }

  uploadImg() {
    var formData = new FormData();
    formData.append('image', this.image1)
    this.service.postRequest(ApiUrl.uploadImg, formData).subscribe((res: any) => {
      this.uploadedImg = res.image
    })
  }

  onSubmit(val: any) {
    let data = {
      message: val.message,
      images: this.uploadedImg,
      payoutId: this.payoutId

    }





    if (!val.message) {
      this.toastr.error("Type Your Message First")
    } else {
      this.service.postRequest(ApiUrl.sendpayoutMsg, data).subscribe((res: any) => {
        this.toastr.success(res.message)
        location.reload();

      })
    }

  }



  goback() {
    this.router.navigate(['payoutappeal'])

  }

}
