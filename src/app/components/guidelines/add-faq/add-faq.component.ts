import { Component, Inject, OnInit } from '@angular/core';
import {MatDialog, MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

@Component({
  selector: 'app-add-faq',
  templateUrl: './add-faq.component.html',
  styleUrls: ['./add-faq.component.scss']
})
export class AddFaqComponent implements OnInit {

title:any
description:any
formName:any

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    public dialog:MatDialog,
    public dialogRef: MatDialogRef<AddFaqComponent>
  ) { }

  ngOnInit(): void {
  
  }


  saveFaq(){
    this.spinner.show()
    var title = ((document.getElementById("title") as HTMLInputElement).value);
    var description = ((document.getElementById("description") as HTMLInputElement).value);

    let val = {
    title: title,
    description:description,
    type:3, 
    userType:this.data.userType
    }

    this.service.postRequest(ApiUrl.addGuideline,val).subscribe((res:any)=>{
    this.toastr.success(res.message)
    this.spinner.hide()
    this.dialogRef.close(res);
    })
    
  }


}
