import { Component, OnInit } from '@angular/core';
import { DateRange } from '@angular/material/datepicker';

@Component({
  selector: 'app-calender',
  templateUrl: './calender.component.html',
  styleUrls: ['./calender.component.scss']
})
export class CalenderComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  selectedDateRange:any = DateRange;

  onSelectedChange(date: Date): void {
  
    if (
      this.selectedDateRange &&
      this.selectedDateRange.start &&
      date > this.selectedDateRange.start &&
      !this.selectedDateRange.end
    ) {
      this.selectedDateRange = new DateRange(
        this.selectedDateRange.start,
        date
      );
      
    } else {
      this.selectedDateRange = new DateRange(date, null);
    
    } 
    console.log(this.selectedDateRange) 
    console.log(this.selectedDateRange.start)
    console.log(this.selectedDateRange.end)
  }

}
