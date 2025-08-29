import { Component, OnInit } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-all-dp-map',
  templateUrl: './all-dp-map.component.html',
  styleUrls: ['./all-dp-map.component.scss']
})
export class AllDpMapComponent implements OnInit {

  lat: number = 30.7333;
  lng: number = 76.7794;

  data:any = []
  geoPosition:any=[]

  constructor(
    private service : ApiService,
     private toastr: ToastrService,
     private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    
    this.getAllDp()

   
  }


  getAllDp() {
    this.service.getRequest(ApiUrl.allDpRegistration).subscribe((res: any) => {
    //  console.log(res)
      this.data = res.data
     // console.log(this.data)
      res.data.map((a:any)=>{
        if(a.geoPosition != undefined)
        this.geoPosition.push({geo:a.geoPosition, name:a.name, dpNo:a.dpNumber})
            })
           // console.log(this.geoPosition)

    })
  }

}
