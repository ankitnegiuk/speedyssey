import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { NgxSpinner } from 'ngx-spinner/lib/ngx-spinner.enum';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { GenerateNotificationComponent } from './generate-notification/generate-notification.component';

@Component({
  selector: 'app-detaile-approved',
  templateUrl: './detaile-approved.component.html',
  styleUrls: ['./detaile-approved.component.scss']
})
export class DetaileApprovedComponent implements OnInit {

  name:any
  id:any

  constructor(
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private service: ApiService,
    private spinner: NgxSpinnerService,
  ) { }

  ngOnInit(): void {
    this.spinner.hide()
    this.id = this.data.dataKey._id
    this.name = this.data.dataKey.name
    console.log(this.data)
  }

  generateNotification(){

    this.dialog.open(GenerateNotificationComponent, {
      height: '90vh',
      width: '30vw',
     data: this.data
    });
  }

}
