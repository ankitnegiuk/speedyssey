

import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CorporateExcelComponent } from './corporate-excel/corporate-excel.component';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { MatSort, Sort } from '@angular/material/sort';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { indexOf } from 'lodash';

declare var $: any;

@Component({
  selector: 'app-corporate-account',
  templateUrl: './corporate-account.component.html',
  styleUrls: ['./corporate-account.component.scss']
})
export class CorporateAccountComponent implements OnInit {

  btnType: number = 1


  corporateArr: any
  data: any = []

  selectedData: any[] = [];
  totalDistance1: any;


  dataSource = new MatTableDataSource<any>([]);
  displayedColumns: string[] = ['select', 'customerNo', 'batchNo', 'name1', 'location1', 'houseNo1', 'unitNo1', 'city1', 'postalCode1', 'province1', 'itemName1', 'contactNo1', 'senderEmail1', 'remarks1',
    'name2', 'location2', 'houseNo2', 'unitNo2', 'city2', 'postalCode2', 'province2', 'itemName2', 'contactNo2', 'senderEmail2', 'remarks2', 'distance'];

  @ViewChild(MatPaginator) private paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort
  loading: any = false
  selection = new SelectionModel<any>(true, []);

  totalCost: any = 0
  totalDistance: any = 0
  selectedOrder: any
  adminType: any
  orderArr: any
  invoice: any

  // filters 
  searchValue: any

  constructor(private router: Router,
    public route: ActivatedRoute,
    private dialog: MatDialog,
    private service: ApiService,
    private spinner: NgxSpinnerService,
    private toastr: ToastrService) { }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    this.getCorporateOrders()
  }

  changeTab() {
    // this.btnType = index
    this.router.navigate(['unpicked'])
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  calculateDistance(type: any, data: any, e: any) {
    this.totalDistance = 0;
    // console.log(data)
    if (type == 2) {
      if (e == false) {
        this.selectedData.push(data)
      } else if (e == true) {

        var index = this.selectedData.findIndex(x => x._id == data._id);
        // console.log(index)
        this.selectedData.splice(index, 1)

      }

    } else if (type == 1) {
      if (e == false) {
        this.selectedData = this.data
      } else if (e == true) {
        this.selectedData = []
      }

    }

    this.selectedData.filter((x: any) => {

      this.totalDistance = this.totalDistance + Number(parseInt(x.dropOff.distance));
    })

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
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator
  }

  sort1: any = 1

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {

    this.dataSource.data = this.data.filter((x: any) => {

      if (this.filterKey != 0 && this.searchValue) {
        if (this.filterKey == 1 && x.pickUp.firstName.indexOf(this.searchValue) == -1) return false
        else if (this.filterKey == 3 && parseInt(x.pickUp.phone).toString().trim().indexOf(this.searchValue) == -1) return false
        else if (this.filterKey == 4 && x.pickUp.senderEmail.toString().trim().toLowerCase().indexOf(this.searchValue) == -1) return false
        else if (this.filterKey == 5 && x.pickUp.customerNo.trim().toLowerCase().indexOf(this.searchValue) == -1) return false

      } else if (this.searchValue) {
        var search = this.searchValue.toLowerCase().trim();
        if (x.pickUp.firstName.toLowerCase().trim().indexOf(search) == -1 &&

          parseInt(x.pickUp.phone).toString().trim().indexOf(search) == -1 &&
          x.pickUp.senderEmail.toString().trim().toLowerCase().indexOf(search) == -1 &&
          x.pickUp.customerNo.trim().toLowerCase().indexOf(search) == -1

        ) return false
      }

      return true
    })
  }

  // filter function
  filterKey: any;
  name: any

  filter(val: any) {
    // console.log(val);
    this.name = val;
    this.filterKey = val;
    this.applyFilter();
  }

  getCorporateOrders() {

    this.service.getRequest(ApiUrl.getCorporateOrder).subscribe((res: any) => {
      this.loading = true
      this.data = res.data

      this.dataSource.data = res.data
      this.corporateArr = res.data
      if (res.data.length) {
        res.data.map((a: any) => {
          this.totalCost += a.dropOff.cost

          var x = parseInt(a.dropOff.distance);

          if (x != undefined && typeof (x) == 'number' && Number.isNaN(x) == false) {

          }
        })
      }
      this.spinner.hide()
    })

  }

  approvedOrder(e: any) {
    this.spinner.show()
    var data = {
      data: e
    }
    this.service.postRequest(ApiUrl.approveCorporateOrder, data).subscribe((res: any) => {
      if (res.success == true) {
        this.toastr.success(res.message)

        window.location.reload();
      }
      else {
        this.spinner.hide()
        this.toastr.error(res.message)
      }

    })


  }

  bulkApprove() {
    console.log(this.invoice, "check invoice value")
    if (this.adminType.accessType.corporateAccount.write == true) {
      let a: any = []

      let arrr: any = this.selection.selected
      let pickUp: any = arrr[0].pickUp
      let dropOff: any = []
      arrr.map((arr: any) => {
        dropOff.push({
          firstName: arr.dropOff.firstName,
          enterStreetAddress: arr.dropOff.enterStreetAddress,
          city: arr.dropOff.city,
          postalCode: arr.dropOff.postalCode,
          province: arr.dropOff.province,
          phone: Number(arr.dropOff.phone),
          itemName: arr.dropOff.itemName,
          description: arr.dropOff.description,
          remarks: arr.dropOff.remarks,
          houseNo: arr.dropOff.houseNo,
          unitNo: arr.dropOff.unitNo,
          recieverEmail: arr.dropOff.recieverEmail,
          distance: arr.dropOff.distance,
          time: arr.dropOff.time,
          length: arr.dropOff.length,
          width: arr.dropOff.width,
          height: arr.dropOff.height,
          quantity: arr.dropOff.quantity,
        })
      })

      this.selection.selected.forEach(s => a.push(s._id));

      var dataa: any = {
        pickUp: pickUp,
        dropOff: dropOff,
        data: a,
        vehicleType: arrr[0].vehicleType,
        batchOrderNo: arrr[0].batchOrderNo,
        invoice: this.invoice
      }

      if (this.selection.selected && this.selection.selected.length) {
        this.service.postRequest(ApiUrl.corporateMultiApprove, dataa).subscribe({
          next: (res: any) => {
            console.log(res)
            this.getCorporateOrders();
            this.toastr.success(res.message);
            setTimeout(() => {
              window.location.reload();
            }, 1000);
            this.spinner.hide();
          }, error: (err: any) => {
            this.toastr.error(err.message);
            this.spinner.hide();
          }
        })
      } else {
        this.toastr.error("Select Order First")
      }
    }
  }


  disApprove() {

    let a: any = []
    if (this.selection.selected && this.selection.selected.length) {
      this.selection.selected.forEach(s => a.push(s._id));
      var data = {
        idArr: a
      }

      this.service.postRequest(ApiUrl.corporateDisApprove, data).subscribe((res: any) => {
        this.getCorporateOrders()
        this.toastr.success(res.message)
        setTimeout(() => {
          window.location.reload();
        }, 1000);

      })
    } else {
      this.toastr.error("Select Order First")
    }
  }

  assignToDriver() {
    if (this.adminType.accessType.corporateAccount.write == true) {
      let a: any = []
      this.selection.selected.forEach(s => a.push(s._id));
      localStorage.setItem("corporateOrders", JSON.stringify(a));
      if (a.length) {
        this.router.navigate(['corporate-account/basicinfo'])
      } else {
        this.toastr.info("Select Order First")
      }
    }
    else {
      this.toastr.error('Please Select Order First')
    }
  }



}
