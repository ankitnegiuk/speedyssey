import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { GenerateNotification2Component } from '../detaile-approved/generate-notification2/generate-notification2.component';

import {MAT_DIALOG_DATA} from '@angular/material/dialog';

@Component({
  selector: 'app-detail-rejected',
  templateUrl: './detail-rejected.component.html',
  styleUrls: ['./detail-rejected.component.scss']
})
export class DetailRejectedComponent implements OnInit {
  name:any

  constructor(
    private dialog:MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { 

  }

  ngOnInit(): void {
this.name = this.data.dataKey.name
    console.log(this.data)

  
  }
  generateNotification2(){
    this.dialog.open(GenerateNotification2Component, {
      // height: '90vh',
      width: '30vw',
      data: this.data
    });
  }


}
