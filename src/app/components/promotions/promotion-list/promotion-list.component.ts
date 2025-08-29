import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { CreatePromoComponent } from '../create-promo/create-promo.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-promotion-list',
  templateUrl: './promotion-list.component.html',
  styleUrls: ['./promotion-list.component.scss']
})
export class PromotionListComponent implements OnInit {
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;

  data: any = []
  loading: boolean = false
  promoCount: any = 0
  logsCount: any = 0

  displayedColumns: string[] = ['promoCode', 'startDate', 'startTime', 'endDate', 'endTime', 'status', 'action'];

  btnType: number = 1
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  // filters 
  searchValue: any

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.name = 1;
    this.selectOptions(1)
    this.spinner.show()
    this.getPromoList()

  }

  createPromo() {
    this.dialog.open(CreatePromoComponent, {

    }).afterClosed().subscribe(() => this.getPromoList());

  }
  editPromo(e: any) {
    this.dialog.open(CreatePromoComponent, {
      data: e
    }).afterClosed().subscribe(() => this.getPromoList());
  }

  changeTab(index: any) {
    this.btnType = index
    if (index == 1) {
      this.router.navigate(['promotionlist'])
    } else {
      this.router.navigate(['promotionlogs'])
    }


  }

  getPromoList() {
    this.service.getRequest(ApiUrl.getPromo).subscribe((res: any) => {
      this.data = res.data
      this.promoCount = res.data.length
      this.dataSource.data = res.data
      if (res) {
        this.loading = true
      }
      this.spinner.hide()
    })
  }

  deletePromo(element: any) {
    let data: any = []
    data.push(element)
    if (data.length == 0) {
      this.toastr.error('Please Select Promo')
    } else {
      data = {
        data: data
      }

      console.log(data)
      this.spinner.show()
      this.service.postRequest(ApiUrl.deletePromo, data).subscribe((res: any) => {
        this.toastr.success(res.message)
        this.spinner.hide()
        this.getPromoList()
      })
    }


  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }


  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator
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


  }

  oldToNew() {

    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });
  }


  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {
    // console.log(this.data)
    this.dataSource.data = this.data.filter((x: any) => {


      if (this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (x.promoCode?.trim().toLowerCase().indexOf(searchValue) == -1) return false
      }

      return true
    })
  }


  name: any



  filter(val: any) {

    this.filter1 = true

    console.log(val)

    if (val == 1) {
      if (this.name == 1) {
        this.getPromoList()
        this.name = 0
      } else {
        this.name = 1
      }
      this.dataSource.filterPredicate = (data:
        { name: string }, filterValue: string) =>
        data.name.trim().toLowerCase().indexOf(filterValue) !== -1


    }


    else if (val == 2) {
      if (this.name == 2) {
        this.name = 0
        this.getPromoList()
      } else {
        this.name = 2
      }
      this.dataSource.data = this.data.filter((a: any) => a.status == 0)
    }

    else if (val == 3) {
      if (this.name == 3) {
        this.name = 0
        this.getPromoList()
      } else {
        this.name = 3
      }
      this.dataSource.data = this.data.filter((a: any) => a.status == 1)
    }

    else if (val == 4) {
      if (this.name == 4) {
        this.name = 0
        this.getPromoList()

      } else {
        this.name = 4
      }
      this.dataSource.data = this.data.filter((a: any) => a.status == 2)

    }

  }

}
