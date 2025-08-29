import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ReceiptComponent } from 'src/app/components/dashboard/orders/assign-dp/receipt/receipt.component';
import { Router } from '@angular/router';
import { ApiUrl } from 'src/app/services/apiUrl';
import { ApiService } from 'src/app/services/api.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-un-picked',
  templateUrl: './un-picked.component.html',
  styleUrls: ['./un-picked.component.scss']
})
export class UnPickedComponent implements OnInit {

  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  missingOrderData: any;

  constructor(private dialog: MatDialog, private router: Router, private service: ApiService,
    private toastr: ToastrService) { }

  // filters 
  searchValue: any

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.selectOptions(1)
    this.service.getRequest(ApiUrl.missingOrder).subscribe((res: any) => {
      this.dataSource.data = res.data;
      console.log(this.dataSource.data)
    })
  }

  btnType: number = 2

  changeTab() {
    // this.btnType = index
    this.router.navigate(['corporate-account'])
  }

  loading: any



  data: any = [

  ]

  displayedColumns: string[] = ['select', 'customerNo', 'orderNumber', 'name1', 'location1', 'houseNo1', 'unitNo1', 'city1', 'postalCode1', 'province1', 'itemName1', 'contactNo1', 'senderEmail1', 'remarks1',
    'name2', 'location2', 'houseNo2', 'unitNo2', 'city2', 'postalCode2', 'province2', 'itemName2', 'contactNo2', 'senderEmail2', 'remarks2', 'distance'];
  dataSource = new MatTableDataSource<any>(this.data);
  selection = new SelectionModel<any>(true, []);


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

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }


  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator
  }
  orderNumber() {
    this.router.navigate(['/dashboard/assigndp/4'])

  }


  assigndp() {
    let a: any[] = []
    console.log(this.selection.selected)
    this.selection.selected.forEach(s => a.push({ id: s._id, orderId: s.orderId._id, orderNo: s.orderNo, batchOrderNo: s.pickUpData.batchOrderNo, province: s.pickUpData.pickUp.province, postalCode: s.pickUpData.pickUp.postalCode, vehicleType: s.pickUpData.vehicleType }));
    localStorage.setItem("selectedOrders", JSON.stringify(a));
    if (a.length) {
      this.router.navigate(['/dashboard/assigndp/' + `1`])
    } else {
      this.toastr.info("Select Order First")
    }
  }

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
    console.log(this.data)
    this.dataSource.data = this.data.filter((x: any) => {

      if (this.filterKey != 0 && this.searchValue) {
        if (this.filterKey == 1 && x.dropOff.firstName.indexOf(this.searchValue) == -1) return false
        else if (this.filterKey == 2 && x.pickUp.firstName.indexOf(this.searchValue) == -1) return false
        else if (this.filterKey == 3 && parseInt(x.phone).toString().trim().indexOf(this.searchValue) == -1) return false
        else if (this.filterKey == 4 && x.pickUp.senderEmail.toString().trim().toLowerCase().indexOf(this.searchValue) == -1) return false

      } else if (this.searchValue) {
        if (x.dropOff.firstName.indexOf(this.searchValue) == -1 &&
          x.pickUp.firstName.indexOf(this.searchValue) == -1 ||
          parseInt(x.phone).toString().trim().indexOf(this.searchValue) == -1 &&
          x.pickUp.senderEmail.toString().trim().toLowerCase().indexOf(this.searchValue) == -1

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
