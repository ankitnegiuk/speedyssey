
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { AddFaqComponent } from '../add-faq/add-faq.component';

@Component({
  selector: 'app-guideline',
  templateUrl: './guideline.component.html',
  styleUrls: ['./guideline.component.scss']
})
export class GuidelineComponent implements OnInit {

  panelOpenState = false;

  icon: any = 1
  userType :any = 1 

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog: MatDialog
  ) { }

  description: any
  id: any
  selectType: number = 1
  FAQ: any
  updatedAt: any
  adminType:any
  updateLogFAQ:any
  termAndConditionLog:any

  general:any = true
  dp:any
  user:any

  ngOnInit(): void {
    let a :any =  localStorage.getItem('data')
    let decrypt :any= this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    this.getGuideline(1)
    this.getUpdatedLog()
  }

  selectOptions(index: any) {
    this.selectType = index.target.value
    this.getGuideline(index.target.value)
    if (this.selectType == 1 || this.selectType == 3) {
      this.icon = 1
    }

  }

  getGuideline(type: any) {
    let a = {
      type: type
    }
    this.spinner.show()
    this.service.putRequest(ApiUrl.getGuideline, a).subscribe((res: any) => {
      this.description = res.data[0]?.description
      this.id = res.data[0]?._id
      this.updatedAt = res.data[0]?.updatedAt
      this.spinner.hide()
    })
    if (type == 3) {
      this.getFAQ()
    }

  }

  getFAQ() {
    this.spinner.show()
    var data ={
      userType : this.userType
    }
    this.service.postRequest(ApiUrl.getFaq , data ).subscribe((res: any) => {
      this.FAQ = res.data
      this.spinner.hide()
    })
  }

  deleteFaq(id: any) {
    this.spinner.show()
    this.service.deleteRequest(ApiUrl.deletwFaq + id).subscribe((res: any) => {
      this.spinner.hide()
      this.getFAQ()
    })
  }


selectFaqType(e:any , value:any){
  if (value == 'general') {
    this.general = e.currentTarget.checked == true;
    this.user = false
    this.userType = 1
    this.dp = false
    this.getFAQ()
  } else if (value == 'user') {
    this.user = e.currentTarget.checked == true;
    this.general = false
    this.userType = 2
    this.dp = false
    this.getFAQ()
  } else  {
    this.dp = e.currentTarget.checked == true;
    this.user = false
    this.userType = 3
    this.general = false
    this.getFAQ()
  }
}

  updateGuideline(val: any) {
    this.spinner.show()
    val.id = this.id

    this.service.putRequest(ApiUrl.editGuideline, val).subscribe((res: any) => {
      this.spinner.hide()
      this.toastr.success(res.message)
    })
  }


  openDialog() {
    var e = {
      userType : this.userType,
      add :'add'
    }
    this.dialog.open(AddFaqComponent, {
      width: '330px',
      // height: '400px',
      data: e
    }).afterClosed().subscribe((res:any) => {
      if(res)
      this.getFAQ()
    }
  );
  }


  saveFaq() {
    var data1:any=[]
    var updatedAt:Date =  new Date()
    this.FAQ.map((a:any)=>{
    data1.push({_id:a._id, type: a.type, userType:a.userType, title: a.title, description: a.description, status: a.status, updatedAt:updatedAt.toDateString()});
    })

    let data = {
      data : data1
    }
    
    console.log(data)
      this.spinner.show()
      this.service.putRequest(ApiUrl.updateFaq,data).subscribe((res:any)=>{
      this.toastr.success(res.message)
      this.spinner.hide()
      this.getFAQ()

    })

  }


  getUpdatedLog(){
      this.service.getRequest(ApiUrl.updatedLog).subscribe((res:any)=>{
      this.updateLogFAQ = res.faq[0].updatedAt
      this.termAndConditionLog = res.termConditon.updatedAt
    })
  }

 
}

