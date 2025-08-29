
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { ConfirmationDialogComponent } from '../../DP-Registration/confirmation-dialog/confirmation-dialog.component';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-dp-onboarding',
  templateUrl: './dp-onboarding.component.html',
  styleUrls: ['./dp-onboarding.component.scss']
})
export class DpOnboardingComponent implements OnInit {

  @ViewChild(MatPaginator) paginator: any = MatPaginator;



  activeClass: any = 'Pending'
  activeClass1: any = 'Rejected'
  activeClass3: any = 'Approved'
  activeTab: number = 1;
  myColorVaraible1: any = "white"
  myColorVaraible2: any = "#EE832C"
  adminType: any

  data: any = []
  allDp: any
  pendingDp: any
  approvedDp: any
  rejectedDp: any
  loading: any = false

  activeList: any = [
    { status: 'Pending' },
  ]
  activeList1: any = [
    { status: 'Rejected' },
  ]
  activeList2: any = [
    { status: 'Approved' },

  ]

  displayedColumns: string[] = ['dpNumber', 'fullName', 'email', 'contactNumber', 'status'];
  dataSource = new MatTableDataSource<any>(this.data);
  selection = new SelectionModel<any>(true, []);

  // filters 
  searchValue: any

  constructor(
    private router: Router,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    public route: ActivatedRoute,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    // by default "All" option of filter is selected
    this.name = 0;
    this.filterKey = 0;

    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    //console.log(this.adminType)
    this.getAllDp()
    this.selectOptions(2)
  }

  click(e: any) {
    // console.log(e)

    this.activeClass = e

  }
  click1(e: any) {
    // console.log(e)

    this.activeClass1 = e

  }
  click2(e: any) {
    //  console.log(e)

    this.activeClass3 = e

  }

  changeTab(index: any) {
    this.activeTab = index;
    if (index == 1) {
      window.location.reload();
    }
  }
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator
  }

  documents(id: any) {

    this.router.navigateByUrl(`/onboarding/dponboardingDoc/${id}`)
  }

  statuss: any = [
    { value: 2, status: 'Rejected' },
    { value: 1, status: 'Approved' },
    { value: 0, status: 'Pending' },
  ];


  approved(id: any, e: any) {
    console.log(e)
    if (this.adminType.accessType.dpOnboarding.write == true) {

      let name: any
      if (e == 1) {
        name = 'approve the onboarding document of'
      }
      else if (e == 2) {
        name = 'reject  the onboarding document of'
      } else {
        name = 'pending the  onboarding document of'
      }
      let a = {
        documentApproved: e
      }
      var dialogData = {
        name: name
      }
      this.dialog.open(ConfirmationDialogComponent, {
        height: '320px',
        width: '400px',
        data: dialogData
      }).afterClosed().subscribe((ress: any) => {
        if (ress == 'ok') {
          this.spinner.show()
          this.service.putRequest(ApiUrl.documentApproved + id, a).subscribe((res: any) => {
            this.toastr.success("Updated Successfully")
            this.getAllDp()
            this.spinner.hide()
          })
        }
      })

    } else {
      this.toastr.error('You are not authorized to change the status')
      this.getAllDp()
    }

  }


  getAllDp() {
    this.service.getRequest(ApiUrl.allDpOnbording).subscribe((res: any) => {
      console.log(res)
      this.data = res.data
      this.dataSource.data = res.data
      this.allDp = res.allDp
      this.approvedDp = res.approved
      this.pendingDp = res.pending
      this.rejectedDp = res.rejected
      if (res) {
        this.loading = true
      }
      this.spinner.hide()
    })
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
    this.myColorVaraible2 = "white"
    this.myColorVaraible1 = "#EE832C"
    this.dataSource.data = this.data.sort((a: any, b: any) => {
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
    // console.log(this.dataSource.data)

  }

  oldToNew() {
    this.myColorVaraible1 = "white"
    this.myColorVaraible2 = "#EE832C"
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
        else if (this.filterKey == 2 && x.dpNumber.toString().toLowerCase().trim().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 3 && parseInt(x.phone).toString().trim().indexOf(searchValue) == -1) return false
        else if (this.filterKey == 4 && x.email.trim().toLowerCase().indexOf(searchValue) == -1) return false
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
