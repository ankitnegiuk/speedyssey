import { Component, OnInit, Inject } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-order-image-dialog',
  templateUrl: './order-image-dialog.component.html',
  styleUrls: ['./order-image-dialog.component.scss']
})
export class OrderImageDialogComponent implements OnInit {

  constructor(public route: ActivatedRoute,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<OrderImageDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  imageUrl: any
  image: any
  checkFileExt: any
  imgs: any = [];
  ngOnInit(): void {
    this.imageUrl = environment.imageUrl
    this.checkFileExt = this.data
    
    for (let i = 0; i < this.data.allImg.length; i++) {
      var x = this.imageUrl + this.data.allImg[i];
      console.log(x)
      this.imgs.push(x);
    }
  
  }


  close() {

    this.dialogRef.close()
  }

}
