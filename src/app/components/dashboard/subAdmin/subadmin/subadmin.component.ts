import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { ApiService } from 'src/app/services/api.service';
import { ToastrService } from 'ngx-toastr';
import { ApiUrl } from 'src/app/services/apiUrl';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatSort, Sort } from '@angular/material/sort';


@Component({
  selector: 'app-subadmin',
  templateUrl: './subadmin.component.html',
  styleUrls: ['./subadmin.component.scss']
})


export class SubadminComponent implements OnInit {
  @ViewChild(MatPaginator, { static: true }) paginator: any = MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: any = MatSort;


  data: any = []
  filter1: any = false
  loading: any
  adminTypee: any

  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"


  statuss: any = [
    { value: 1, status: 'Suspend' },
    { value: 0, status: 'Approved' },
    { value: 2, status: 'Delete' },
  ];

  // filters 
  searchValue: any

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
  ) { }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    this.getSubAdmin()
    this.selectOptions(2)
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminTypee = JSON.parse(decrypt)

  }


  approved(id: any, e: any) {
    if (this.adminTypee.adminType == 0) {
      this.spinner.show()
      let a = {
        status: e
      }
      this.service.putRequest(ApiUrl.subAdminApproved + id, a).subscribe((res: any) => {
        if (a.status == 2) {
          this.toastr.error(res.message)
        } else {
          this.toastr.success(res.message)
        }
        this.getSubAdmin()
        this.spinner.hide()
      })
    } else {
      this.toastr.error('You are not authorized to change the status')
    }
  }



  getSubAdmin() {
    this.service.getRequest(ApiUrl.getSubAdmin).subscribe((res: any) => {
      this.data = res.data;
      this.dataSource.data = res.data;
      if (res) {
        this.loading = true
      }
      this.spinner.hide();
    });
  }


  displayedColumns: string[] = ['select', 'name', 'email', 'username', 'contact', 'type', 'status'];
  dataSource = new MatTableDataSource<any>([]);
  selection = new SelectionModel<any>(true, []);

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;

  }

  createForm() {
    this.router.navigate(['subadminform/add'])
  }
  editSubAdmin(id: any) {
    this.router.navigate([`subadminform/${id}`])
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

  goback() {
    this.router.navigate(['/dashboard'])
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
    this.myColorVaraible2 = "white"
    this.myColorVaraible1 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
  }

  oldToNew() {
    this.myColorVaraible1 = "white"
    this.myColorVaraible2 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(a.createdAt) - +new Date(b.createdAt);
    });
  }

  searchClose(e: any) {
    this.searchValue = '';
    this.applyFilter();
  }

  applyFilter() {

    this.dataSource.data = this.data.filter((x: any) => {

      if (this.filterKey != 0 && this.searchValue) {
        var searchValue = this.searchValue.trim().toLowerCase();
        if (this.filterKey == 1 && x?.firstName?.trim().toLowerCase().indexOf(searchValue) == -1 || x?.lastName?.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 2 && x?.email.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && x?.userName.trim().toLowerCase().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 4 && parseInt(x?.phone).toString().trim().indexOf(searchValue) == -1) return false

      } else if (this.searchValue) {
        var searchValue = this.searchValue.toString().trim().toLowerCase();
        if (x.firstName?.trim().toLowerCase().indexOf(searchValue) == -1 ||
          x?.lastName?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x?.email.trim().toLowerCase().indexOf(searchValue) == -1 &&
          x?.userName?.trim().toLowerCase().indexOf(searchValue) == -1 &&
          parseInt(x?.phone).toString().trim().indexOf(searchValue) == -1
        ) return false
      }

      return true
    })
  }

  // filter function
  filterKey: any;
  name: any

  filter(val: any) {
    this.name = val;
    this.filterKey = val;
    this.applyFilter();

  }

}
