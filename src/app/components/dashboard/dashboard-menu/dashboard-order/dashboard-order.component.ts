import { Component, OnInit } from '@angular/core';
import { Router , ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-dashboard-order',
  templateUrl: './dashboard-order.component.html',
  styleUrls: ['./dashboard-order.component.scss']
})
export class DashboardOrderComponent implements OnInit {

  constructor(private router: Router , public route : ActivatedRoute) { }

  btnType:number = 1
  check:any

  ngOnInit(): void {
    this.route.params.subscribe((param:any) =>{
         this.check = param.id 
    })
    if(this.check == 1){
      this.btnType = 1
    }else if(this.check == 2){
      this.btnType = 2
    }else{
      this.btnType = 3
    }
  }

  changeTab(url:string,index: any) {
    this.router.navigate([`${url}`])
    this.btnType = index
  }
  

}
