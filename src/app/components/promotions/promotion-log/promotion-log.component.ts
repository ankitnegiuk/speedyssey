import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { CreatePromoComponent } from '../create-promo/create-promo.component';
import { MatDialog } from '@angular/material/dialog';


@Component({
  selector: 'app-promotion-log',
  templateUrl: './promotion-log.component.html',
  styleUrls: ['./promotion-log.component.scss']
})
export class PromotionLogComponent implements OnInit {
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  logsCount: any = 0
  promoCount: any = 2

  loading: boolean = false

  data: any = []
  displayedColumns1: string[] = ['image', 'promoCode', 'dateAvailable'];
  dataSource = new MatTableDataSource<any>(this.data);

  btnType: number = 2

  // filters 
  searchValue: any

  constructor(private dialog: MatDialog,
    private router: Router
  ) { }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.logsCount = this.data.length
  }



  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator
  }


  changeTab(index: any) {
    this.btnType = index
    if (index == 1) {
      this.router.navigate(['promotionlist'])
    } else {
      this.router.navigate(['promotionlogs'])
    }

  }


  createPromo() {
    this.dialog.open(CreatePromoComponent, {
      // height : '70vh',
      width: '80vh'
    })
    // .afterClosed().subscribe(() => this.getPromoList());

  }

  filter1: any = false
  sort1: any = 1

  selectOptions(index: any) {


    if (index == 1) {
      this.newToOld()
      if (this.sort1 == 1) {
        this.sort1 = 0
      } else {
        this.sort1 = 1
      }
    }
    else if (index == 2) {
      this.oldToNew()
      if (this.sort1 == 2) {

        this.sort1 = 0
      } else {
        this.sort1 = 2
      }
    }
  }


  newToOld() {

    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
    // console.log(this.dataSource.data)

  }

  oldToNew() {

    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });

    // console.log(this.dataSource.data)
  }


  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {
    this.dataSource.data = this.data.filter((x: any) => {

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (this.filterKey == 1 && x.name?.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 2 && x.promocode.toString().toLowerCase().trim().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && x.email.toString().toLowerCase().trim().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.name?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x.dpNumber.toString().toLowerCase().trim().indexOf(searchValue) == -1 &&
          parseInt(x.phone).toString().trim().indexOf(searchValue) == -1 &&
          x.email.trim().toLowerCase().indexOf(searchValue) == -1
        ) return false
      }

      return true
    })
  }

  // filter function
  filterKey: any;
  name: any

  filter(val: any) {
    console.log(val);
    this.name = val;
    this.filterKey = val;
    this.applyFilter();
  }


}
