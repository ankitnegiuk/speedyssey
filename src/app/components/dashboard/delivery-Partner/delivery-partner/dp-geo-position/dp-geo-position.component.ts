import { Component, Inject, OnInit } from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';

@Component({
  selector: 'app-dp-geo-position',
  templateUrl: './dp-geo-position.component.html',
  styleUrls: ['./dp-geo-position.component.scss']
})
export class DpGeoPositionComponent implements OnInit {

  lat: any 
  lng: any 

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.lat = this.data.latitude
    this.lng =  this.data.longitude
  }

}
