import { Component, OnInit, ViewChild } from '@angular/core';
import { DateRange, MatCalendar, MatCalendarCellCssClasses } from '@angular/material/datepicker';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import {
  CalendarEvent,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
  CalendarView
} from 'angular-calendar';
import { subDays, startOfDay, addDays } from 'date-fns';

import { Subject } from 'rxjs';

@Component({
  selector: 'app-dp-calender',
  templateUrl: './dp-calender.component.html',
  styleUrls: ['./dp-calender.component.scss']
})
export class DpCalenderComponent implements OnInit {
  @ViewChild(MatCalendar) calendar: MatCalendar<Date> | any;

  // selectedDateRange:any = DateRange;

  selectedDate: any = []
  viewDate: Date = new Date();
  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;
  // events: CalendarEvent[] = [];
  refreshCalendar: Subject<void> = new Subject();

  eventDate: any = new Date()
  calenderArr: any
  startDate: any
  endDate: any
  filterData: any
  searchValue: any
  fromValue: any
  toValue: any
  imageUrl: any

  constructor(private modal: NgbModal, private service: ApiService, public datePipe: DatePipe) { }
  datee: any
  datee2: any
  depTime: any;
  arrTime: any;

  ngOnInit(): void {
    this.imageUrl = environment.imageUrl
    this.datee = new Date().toISOString().split('T')[0]
    this.datee2 = new Date().toISOString().split('T')[0]

    this.searchValue = '';
    this.depTime = '';
    this.arrTime = '';
    this.fromValue = '';
    this.toValue = '';

    //console.log('334')
    this.getCalender()
    //this.dateClass()
  }

  date1(e: any) {
    this.selectedDate = []
    this.datee = e.target.value;
    this.getCalender()
  }

  date2(e: any) {
    this.selectedDate = []
    this.datee2 = e.target.value
    console.log(this.datee2);
    this.getCalender()

  }

  events: CalendarEvent[] = [
    {
      start: subDays(startOfDay(new Date()), 0),
      end: addDays(new Date(), 0),
      title: 'A 3 day event',
    },
  ];

  searchClose(e: any) {
    this.searchValue = '';
    this.search();
  }

  searchName(e: any) {
    this.selectedDate = []
    var searchValue = e.target.value.trim().toLowerCase()
    this.searchValue = e.target.value
    this.calenderArr = this.filterData.filter((x: any) => x.name.trim().toLowerCase().indexOf(searchValue) >= 0)
    this.calenderArr.map((a: any) => {
      this.selectedDate.push(a.date)
      this.dateClass()
      this.calendar.updateTodaysDate()

    })
  }

  search() {

    // ********** if date is selected ********** 
    if (this.datee && this.datee2) {
      this.selectedDate = []
      this.service.getRequest(ApiUrl.getDpCalender).subscribe((res: any) => {

        var start = new Date(this.datee);
        var e = new Date(this.datee2).setHours(23, 59, 59);
        var end = new Date(e);
        this.startDate = start;
        this.endDate = end;

        this.filterData = res.data.filter((x: any) => new Date(x.date) >= this.startDate && new Date(x.date) <= this.endDate)
        this.calenderArr = this.filterData


        // if 'from' search is filled
        if (this.fromValue && !this.toValue) {
          this.calenderArr = this.filterData.filter((x: any) => {
            if (x.fromCity) {
              return x.fromCity.trim().toLowerCase().indexOf(this.fromValue) >= 0
            } else {
              return x.from.trim().toLowerCase().indexOf(this.fromValue) >= 0
            }
          })
        }
        // if both 'from' and 'to' search is filled
        else if (this.fromValue && this.toValue) {
          // console.log("from  && to 11")
          this.calenderArr = this.filterData.filter((x: any) => {
            if (x.fromCity && x.toCity) {
              return x.fromCity.trim().toLowerCase().indexOf(this.fromValue) >= 0 && x.toCity.trim().toLowerCase().indexOf(this.toValue) >= 0
            } else {
              return x.from.trim().toLowerCase().indexOf(this.fromValue) >= 0 && x.to.trim().toLowerCase().indexOf(this.toValue) >= 0
            }

          })
          this.selectedDate = []
          this.calenderArr.map((a: any) => {
            this.selectedDate.push(a.date)
            this.dateClass()
            this.calendar.updateTodaysDate()

          })
        }
        // if 'to' search is filled
        else if (!this.fromValue && this.toValue) {

          this.calenderArr = this.filterData.filter((x: any) => {
            if (x.toCity) {
              return x.toCity.trim().toLowerCase().indexOf(this.toValue) >= 0
            } else {
              return x.to.trim().toLowerCase().indexOf(this.toValue) >= 0
            }

          })
          this.selectedDate = []
          this.calenderArr.map((a: any) => {
            this.selectedDate.push(a.date)
            this.dateClass()
            this.calendar.updateTodaysDate()

          })
        }


      })
    }

    // ********** if date is not selected **********
    // if 'from' search is filled
    if (this.fromValue && !this.toValue) {
      // console.log("from")
      this.calenderArr = this.filterData.filter((x: any) => {
        if (x.fromCity) {
          return x.fromCity.trim().toLowerCase().indexOf(this.fromValue) >= 0
        } else {
          return x.from.trim().toLowerCase().indexOf(this.fromValue) >= 0
        }

      })
      this.selectedDate = []
      this.calenderArr.map((a: any) => {
        this.selectedDate.push(a.date)
        this.dateClass()
        this.calendar.updateTodaysDate()

      })
    }
    // if both 'from' and 'to' search is filled
    else if (this.fromValue && this.toValue) {
      // console.log("from  && to ")
      this.calenderArr = this.filterData.filter((x: any) => {
        return x.from.trim().toLowerCase().indexOf(this.fromValue) >= 0 && x.to.trim().toLowerCase().indexOf(this.toValue) >= 0
      })
      this.selectedDate = []
      this.calenderArr.map((a: any) => {
        this.selectedDate.push(a.date)
        this.dateClass()
        this.calendar.updateTodaysDate()

      })
    }
    // if 'to' search is filled
    else if (!this.fromValue && this.toValue) {
      // console.log("to")
      this.calenderArr = this.filterData.filter((x: any) => {
        return x.to.trim().toLowerCase().indexOf(this.toValue) >= 0
      })
      this.selectedDate = []
      this.calenderArr.map((a: any) => {
        this.selectedDate.push(a.date)
        this.dateClass()
        this.calendar.updateTodaysDate()

      })
    }

  }

  searchFrom(e: any) {
    this.fromValue = e.target.value.trim().toLowerCase()
    this.search();

  }

  searchTo(e: any) {
    this.toValue = e.target.value.trim().toLowerCase();
    this.search();
  }



  onSelectedChange(date: Date): void {
  }


  colors: any = {
    red: {
      primary: '#F05F42',
      secondary: '#FAE3E3'
    },
    blue: {
      primary: '#1e90ff',
      secondary: '#D1E8FF'
    },
    yellow: {
      primary: '#e3bc08',
      secondary: '#FDF1BA'
    }
  };

  departureTime: any;
  arrivalTime: any;
  startHr: any;
  endHr: any;

  onChangeHour(time: any) {
    console.log(time)

    this.search();

    this.depTime = time;

    setTimeout(() => {
      this.calenderArr = this.filterData.filter((x: any) => this.datePipe.transform(x.departureTime, 'h:mm a') == time)
    }, 3000);

  }


  onChangeHour1(time: any) {


    this.arrTime = time;
    this.calenderArr = this.filterData.filter((x: any) => this.datePipe.transform(x.arrivalTime, 'h:mm a') == time)
  }

  getCalender() {
    this.service.getRequest(ApiUrl.getDpCalender).subscribe((res: any) => {
      var start = new Date(this.datee);
      var e = new Date(this.datee2).setHours(23, 59, 59);
      var end = new Date(e);
      this.startDate = start;
      this.endDate = end;

      this.filterData = res.data.filter((x: any) => new Date(x.date) >= this.startDate && new Date(x.date) <= this.endDate)
      this.calenderArr = this.filterData

      this.calenderArr.map((a: any) => {
        this.selectedDate.push(a.date)
      })
      console.log(this.calenderArr)
      this.dateClass()
      this.calendar.updateTodaysDate();
    })

  }

  dateClass() {
    return (date: Date): MatCalendarCellCssClasses => {
      const highlightDate = this.selectedDate
        .map((strDate: any) => new Date(strDate))
        .some((d: any) => d.getDate() === date.getDate() && d.getMonth() === date.getMonth() && d.getFullYear() === date.getFullYear());

      return highlightDate ? 'special-date' : '';
    };
  }

  resetAllFilters() {
    this.selectedDate = []
    this.ngOnInit();
  }


}




