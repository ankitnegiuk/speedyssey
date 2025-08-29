import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { SocketService } from 'src/app/services/socket/socket.service';
import { environment } from 'src/environments/environment';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.scss']
})
export class SupportComponent implements OnInit {
  @ViewChild('lastMessage') inputEl: any = ElementRef;

  btnType: number = 1
  activeUser: number = 0
  details: any
  messageArr: any
  userType: any
  imageURL: any = environment.imageUrl
  dpInfo: any
  adminData: any
  image1: any
  uploadImage: any = []
  markCompleteStatus: any
  vehicleArr: any
  selSupportId: any
  image: any
  data: any = {}
  searchValue: any;
  constructor(
    public service: ApiService,
    private socketService: SocketService,
    private spinner: NgxSpinnerService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.spinner.show()
    this.data = {
      message: ''
    }
    this.socketService.connectSocket()
    let data: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(data)
    this.adminData = JSON.parse(decrypt)
    this.changeTab('index', 1)
    this.searchValue = '';
  }
  getPricing() {

    this.service.getRequest(ApiUrl.pricing).subscribe((res: any) => {

      this.vehicleArr = res.data


    })
  }

  details1: any;
  changeTab(index: any, type: any) {
    this.spinner.show()
    this.messageArr = '';
    this.activeUser = 0;

    this.searchValue = '';
    this.applyFilter();

    var data = {
      type: type
    }
    this.userType = type
    this.btnType = type

    this.socketService.sendData('getSupportUser', this.userType)
    this.socketService.receivedData('getUserss').subscribe((data: any) => {
      this.details = data;
      this.details1 = data;
      console.log(this.details)
      setTimeout(() => {
        this.inputEl?.nativeElement.focus()
      }, 0);
    });
    setTimeout(() => {
      this.spinner.hide()
    }, 1000)
  }


  activeUsers(index: any, id: any, msg: any) {
    this.spinner.show()
    console.log(msg)

    this.dpInfo = msg
    this.selSupportId = id
    console.log('idd', id)

    this.activeUser = index
    var data = {
      id: id,
      name: 'submitdpticket'
    }
    this.socketService.sendData('submitdpticket', id)


    var msgRead = {
      supportId: this.dpInfo.message.supportId
    }

    this.socketService.receivedData(`admin${id}`).subscribe((data: any) => {
      console.log(data)

      if (data.length) {
        console.log(data[0].data[0].supportId)
        console.log(id)
        if (data[0].data[0].supportId == this.selSupportId) {
          this.messageArr = data
          console.log(this.messageArr)
          console.log(this.messageArr.data)
          setTimeout(() => {
            this.inputEl.nativeElement.focus()
          }, 0);
        }
      }

    });
    var msgRead = {
      supportId: this.dpInfo.message.supportId
    }
    this.service.postRequest(ApiUrl.markAsRead, msgRead).subscribe((res: any) => {

    })
    setTimeout(() => {
      this.socketService.sendData('getSupportUser', this.userType)
      this.spinner.hide()
    }, 1000)

  }
  addImage(e: any) {
    var reader = new FileReader();
    this.image = e.target.files[0]
    console.log(this.image)
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.image1 = reader.result
      console.log(this.image1)
      this.uploadImg();
    }
    e.target.value = ''
  }

  removeImg() {
    this.image = '';
    this.image1 = '';
  }

  uploadImg() {
    this.spinner.show();
    this.uploadImage = [];
    var formData = new FormData();
    formData.append('image', this.image)
    this.service.postRequest(ApiUrl.uploadImg, formData).subscribe((res: any) => {
      setTimeout(() => {
        this.inputEl.nativeElement.focus()
      }, 0);
      this.uploadImage.push(res.image)
      this.spinner.hide();
    })
  }

  downloadImage(imgUrl: any, img: any) {
    this.spinner.show();
    // spinner is hide from service
    var data = imgUrl + img;
    console.log(data)
    this.service.download(data);

  }

  onSubmit(e: any) {
    var data = e
    data.supportId = this.dpInfo.message.supportId
    data.ticketNo = this.dpInfo.message.ticketNo,
      data.userType = this.dpInfo.message.userType
    data.senderId = this.adminData._id
    data.adminId = this.adminData._id
    data.read = 1
    data.image = this.uploadImage
    if (this.dpInfo.message.deliveryPartnerId) {
      data.deliveryPartnerId = this.dpInfo.message.deliveryPartnerId
      data.receiverId = this.dpInfo.message.deliveryPartnerId
    }

    if (this.dpInfo.message.customerId) {
      data.customerId = this.dpInfo.message.customerId
      data.receiverId = this.dpInfo.message.customerId
    }

    this.socketService.sendData('sendMessageToAdmin', data)
    this.socketService.receivedData(`admin${this.dpInfo.message.supportId}`).subscribe((data: any) => {
      if (data.length) {

        if (data[0].data[0].supportId == this.selSupportId) {
          this.messageArr = data

          setTimeout(() => {
            this.inputEl.nativeElement.focus()
          }, 0);
        }
      }
    });
    this.data = {
      message: ''
    }
    this.image1 = ''
    this.image = ''
    this.uploadImage = [];
  }

  messageTime(date: string) {
    let todayDate = new Date().getDate()
    let newDate = new Date(date).getDate()
    let time = new Date(date)
    var returnTime = ''
    var currYear = new Date()
    //  console.log('344')
    if (todayDate == newDate) {

      let timee = time.toLocaleString([], { hour12: true, hour: '2-digit', minute: '2-digit' });
      returnTime = timee.slice(0, -3)

    } else {
      if (currYear.getFullYear() != time.getFullYear()) {
        var dd = String(time.getDate()).padStart(2, '0');
        var mm = String(time.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = String(time.getFullYear());
        returnTime = mm + '.' + dd + '.' + yyyy.slice(2);
      } else {
        let a = time.getMonth() + 1
        const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        let name = month[time.getMonth()];
        returnTime = time.getDate() + ' ' + name
      }
      return returnTime
    }
    return returnTime

  }


  markAsComplete() {
    // console.log(this.dpInfo)
    var data = {
      supportId: this.dpInfo.message.supportId
    }
    this.service.postRequest(ApiUrl.completeSupportTicket, data).subscribe((res: any) => {
      if (res.success == true) {
        this.toastr.success(res.message)

      }
    })
  }

  applyFilter() {
    if (this.btnType == 1) {
      if (this.searchValue == '' || this.searchValue == undefined) {
        this.details = this.details1;
      } else {
        this.details = this.details1.filter((x: any) => {
          if (this.searchValue) {
            var searchValue = this.searchValue.trim().toLowerCase();
            if (x.message.customer.name?.trim().toLowerCase().indexOf(searchValue) >= 0) {
              return x;
            }
          }
        })
      }
    } else {
      if (this.searchValue == '' || this.searchValue == undefined) {
        this.details = this.details1;
      } else {
        this.details = this.details1.filter((x: any) => {
          if (this.searchValue) {
            var searchValue = this.searchValue.trim().toLowerCase();
            if (x.message.dp.name?.trim().toLowerCase().indexOf(searchValue) >= 0) {
              return x;
            }

          }
        })
      }
    }
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

}
