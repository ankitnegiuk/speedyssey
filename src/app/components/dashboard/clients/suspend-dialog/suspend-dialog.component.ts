import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA , MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-suspend-dialog',
  templateUrl: './suspend-dialog.component.html',
  styleUrls: ['./suspend-dialog.component.scss']
})
export class SuspendDialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<SuspendDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
  }
  close(){    
    this.dialogRef.close()
  }
  ok(){
    this.dialogRef.close('ok')
  }

}
