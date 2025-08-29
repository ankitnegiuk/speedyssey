import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { SummaryCAComponent } from './summary-ca/summary-ca.component';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
@Component({
  selector: 'app-basic-info',
  templateUrl: './basic-info.component.html',
  styleUrls: ['./basic-info.component.scss']
})
export class BasicInfoComponent implements OnInit {


  data: any = []
  totalItem: any
  totalCost: any = 0
  totalKm: any = 0



  dataSource = new MatTableDataSource<any>([]);
  displayedColumns: string[] = ['customerNo', 'name1', 'location1', 'houseNo1', 'unitNo1', 'city1', 'postalCode1', 'province1', 'itemName1', 'contactNo1', 'senderEmail1', 'remarks1',
    'name2', 'location2', 'houseNo2', 'unitNo2', 'city2', 'postalCode2', 'province2', 'itemName2', 'contactNo2', 'senderEmail2', 'remarks2', 'distance', 'status'];

  @ViewChild(MatPaginator) private paginator: any = MatPaginator;

  loading: any = false
  selection = new SelectionModel<any>(true, []);

  adminType: any
  corporateIds: any
  corporateArr: any

  constructor(
    private router: Router,
    public route: ActivatedRoute,
    private dialog: MatDialog,
    private service: ApiService
  ) { }

  ngOnInit(): void {
    let b: any = localStorage.getItem('corporateOrders')
    this.corporateIds = JSON.parse(b)
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    this.getSelectedOrder()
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

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  basicPage() {
    this.router.navigate(['corporate-account/basicinfo'])
  }


  goback() {
    this.router.navigate(['corporate-account'])
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator
  }


  getSelectedOrder() {
    var data = {
      orderId: this.corporateIds
    }
    this.service.postRequest(ApiUrl.getCorporateOrderById, data).subscribe((res: any) => {
      this.loading = true
      this.corporateArr = res.data
      this.data = res.data
      this.dataSource.data = res.data
      this.totalItem = this.corporateArr.length
      res.data.map((a: any) => {
        this.totalCost += a.dropOff.cost
        this.totalKm += parseInt(a.dropOff.distance)
      })
    })
  }


  openDialog() {
    this.dialog.open(SummaryCAComponent, {
      autoFocus: false,
    })


  }

}




