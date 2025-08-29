import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SendMoneyComponent } from './send-money/send-money.component';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-bank-info',
  templateUrl: './bank-info.component.html',
  styleUrls: ['./bank-info.component.scss']
})
export class BankInfoComponent implements OnInit {

  imageUrl: any = environment.imageUrl

  image: any
  image1: any
  file1: any
  file: any

  money: any


  constructor(
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    console.log(this.data)
  }

  addImage(e: any) {
    var reader = new FileReader();
    this.image1 = e.target.files[0]
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.image = reader.result
      console.log(this.image)
    }

  }


  addFile(e: any) {
    var reader = new FileReader();
    this.file1 = e.target.files[0]
    reader.readAsDataURL(e.target.files[0]);
    reader.onloadend = (event: any) => {
      this.file = reader.result
      console.log(this.file1)
    }


  }

  removeImg() {
    this.image = null
    this.image1 = null
    console.log(this.image)
    console.log(this.image1)
  }

  removefile() {
    this.file = ''
    this.file1 = ''
  }

  openDialog() {

    var formData = new FormData();

    formData.append('money', this.money)
    formData.append('image', this.image1)
    formData.append('link', this.file1)



    this.dialog.open(SendMoneyComponent, {

      width: '50vh',
      autoFocus: false
    })
  }

}
