import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-edit-price-dialog',
  templateUrl: './edit-price-dialog.component.html',
  styleUrls: ['./edit-price-dialog.component.scss']
})
export class EditPriceDialogComponent implements OnInit {

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<EditPriceDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
  }
  close(){
    var data ={
      login:'true'
    }
    this.dialogRef.close(data)
  }

  editField(name:any , id:any , e:any){
    console.log(name)
    this.spinner.show()
    var data ={ }
    if(name == 'oneTwenty'){
      data = {
       oneTwenty : e.target.value,
       id:id
     }
    }
   else if(name == 'twentyFifty'){
   data = {
     twentyFifty : e.target.value,
       id:id
     }
    }
    else if(name == 'fiftyHundred'){
     data = {
       fiftyHundred : e.target.value,
       id:id
     }
    }
    else if(name == 'maxHundred'){
      data = {
       maxHundred : e.target.value,
       id:id
     }
    }
    else if(name == 'capacity'){
      data = {
       capacity : e.target.value,
       id:id
     }
    }
    else if(name == 'volumeCapacity'){
   data = {
     volumeCapacity : e.target.value,
       id:id
     }
    }
  else if(name == 'dptwentyFifty'){
   data = {
    dptwentyFifty : e.target.value,
     id:id
   }
    }
    else if(name == 'dpfiftyHundred'){
    data = {
        dpfiftyHundred : e.target.value,
        id:id
     }
    }
    else {
        data = {
         dpmaxHundred : e.target.value,
         id:id
     }
    }

    this.service.putRequest(ApiUrl.editSingleFieldPrice, data).subscribe((res:any) =>{
     this.spinner.hide()
    })
  }
  
  editMultipleField(name:any , e:any){
    this.spinner.show()
    var data ={}
    if(name == 'dponeTwenty')
    data ={

      dponeTwenty : e.target.value,    
    }
    else if(name == 'extraMin'){
      data ={
        extraMin : e.target.value,      
      }
    }
   else{
    data ={
      dpextraMin : e.target.value,      
    }
   }
   this.service.putRequest(ApiUrl.editMultipleFieldPrice, data).subscribe((res:any) =>{
    this.spinner.hide()
  })
  }



}
