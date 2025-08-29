import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ApexTooltip, ApexYAxis, ChartComponent } from 'ng-apexcharts';

import {
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexLegend,
  ApexDataLabels,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexTitleSubtitle,
  ApexStroke,
  ApexFill,
  ApexGrid,
  ApexPlotOptions,
} from 'ng-apexcharts';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  fill: ApexFill;
  legend: ApexLegend;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
  label: any;
  xaxis: ApexXAxis;
  yaxix: ApexYAxis;
  grid: ApexGrid;
  colors: any[];
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  title: ApexTitleSubtitle;
};
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  public chartOptions!: Partial<ChartOptions> | any;
  public chartOptions1!: Partial<ChartOptions> | any;
  public chartOptions2!: Partial<ChartOptions> | any;
  public chartOptionActive!: Partial<ChartOptions> | any;
  public chartOptionAssigned!: Partial<ChartOptions> | any;
  public chartOptionUnAssigned!: Partial<ChartOptions> | any;
  public chartOptionCompleted!: Partial<ChartOptions> | any;
  public chartActiveClient!: Partial<ChartOptions> | any;
  public chartInActiveClient!: Partial<ChartOptions> | any;
  public chartOnlineDp!: Partial<ChartOptions> | any;
  public chartSuspendedDP!: Partial<ChartOptions> | any;
  public chartOfflineDp!: Partial<ChartOptions> | any;

  orderSerialIndex: any
  clientsSerialIndex: any
  dpSerialIndex: any

  activeClientlist: any = []
  inActiveClientlist: any = []
  offlineDplist: any = []
  onlineDPlist: any = []
  suspendDplist: any = []
  activeOrderlist: any = []
  unAssignedOrderlist: any = []
  assignedOrderlist: any = []
  completedOrderlist: any = []



  lineChart: any;
  barChart: any;

  dpData: any = []
  clientData: any = []
  orderData: any = []

  orders: any = []
  clients: any = []
  dp: any = []
  loading: any = false
  loadingdp: any = false
  loadingClients: any = false
  loadingOrders: any = false

  adminType: any

  constructor(private router: Router,
    private route: ActivatedRoute,
    private service: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.spinner.show()
    let a: any = localStorage.getItem('data')
    let decrypt: any = this.service.decrypt(a)
    this.adminType = JSON.parse(decrypt)
    if (this.adminType.phoneVerifyStatus == 0) {
      localStorage.clear();
      this.router.navigate(['/login'])
    }

    this.api()

    this.pchart1(this.orders);
    this.pchart2(this.clients);
    this.pchart3(this.dp);
    this.activeOrder(this.activeOrderlist);
    this.assgnedOrder(this.assignedOrderlist);
    this.unAssgnedOrder(this.unAssignedOrderlist);
    this.CompletedOrder(this.completedOrderlist);
    this.activeClient(this.activeClientlist);
    this.inActiveClient(this.inActiveClientlist);
    this.onlineDP(this.onlineDPlist);
    this.suspendedDp(this.suspendDplist);
    this.offlineDp(this.offlineDplist);

  }



  api() {

    this.spinner.show()
    this.service.getRequest(ApiUrl.dashboard).subscribe((res: any) => {
      this.dpData = res.data.deliveryPartner
      this.clientData = res.data.client
      this.orderData = res.data.order
      if (res) {
        this.loading = true
        if (this.orderData.active || this.orderData.unAssign || this.orderData.assign || this.orderData.complete) {
          this.loadingOrders = true

        } else {
          this.loadingOrders = false
        }

        if (this.clientData.activeClient || this.clientData.inActiveClient) {
          this.loadingClients = true

        } else {
          this.loadingClients = false
        }

        if (this.dpData.offlineDp || this.dpData.onlineDP || this.dpData.suspendDp) {
          this.loadingdp = true
        } else {
          this.loadingdp = false
        }
      }

      this.service.getRequest(ApiUrl.chartData).subscribe((res: any) => {


        this.activeClient(res.activeClient);
        this.inActiveClient(res.inactiveClient);
        this.onlineDP(res.onlineDP);
        this.suspendedDp(res.suspendDp);
        this.offlineDp(res.offlineDp);
        this.activeOrder(res.activeOrder);
        this.assgnedOrder(res.assignOrder);
        this.unAssgnedOrder(res.unAssignOrder);
        this.CompletedOrder(res.completeOrder);

      })


      this.orders.push(this.orderData.assign, this.orderData.unAssign, this.orderData.active, this.orderData.complete)
      this.clients.push(this.clientData.activeClient, this.clientData.inActiveClient)
      this.dp.push(this.dpData.onlineDP, this.dpData.suspendDp, this.dpData.offlineDp)
      this.pchart1(this.orders);
      this.pchart2(this.clients);
      this.pchart3(this.dp);
      this.spinner.hide()
    })

  }

  pchart1(data: any) {

    let that = this
    this.chartOptions = {

      series: data,
      legend: {
        show: false,
        position: 'bottom',
        itemMargin: {
          horizontal: 5,
          vertical: 21,
        },
      },
      chart: {
        height: 200,
        width: 480,
        type: 'pie',
      },
      plotOptions: {
        pie: {
          offsetX: 0,
          offsetY: 0,
          dataLabels: {
            offset: -15,
          },
        },
      },

      colors: ['#FFB240', '#D7D7D7', '#5498FF', '#22B46E'],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 0,
        dashArray: 0,
      },

      labels: ['Assigned', 'Unassigned', 'Active', 'Completed'],
      responsive: [
        {
          breakpoint: 1180,
          options: {
            chart: {
              height: 310,
              width: 310,
            },
            legend: {
              position: 'bottom',
              itemMargin: {
                horizontal: 5,
                vertical: 10,
              },
            },
            itemMargin: {
              horizontal: 5,
              vertical: 20,
            },
          },
        },
      ],
    };
  }
  pchart2(data: any) {
    let that = this
    this.chartOptions1 = {
      series: data,
      chart: {
        height: 200,
        width: 480,
        type: 'pie',
      },
      plotOptions: {
        pie: {
          offsetX: 0,
          offsetY: 0,
          dataLabels: {
            offset: -15,
          },
        },
      },
      dataLabels: {
        enabled: true,

        textAnchor: 'middle',
        distributed: false,
      },
      legend: {
        show: false,
        position: 'bottom',
        itemMargin: {
          horizontal: 5,
          vertical: 12,
        },
      },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 0,
        dashArray: 0,
      },
      colors: ['#FFC940', '#DFDFDF'],
      labels: ['Active Clients', 'Inactive Clients'],
      responsive: [
        {
          breakpoint: 1180,
          options: {
            chart: {
              height: 310,
              width: 310,
            },
            legend: {
              position: 'bottom',
              itemMargin: {
                horizontal: 5,
                vertical: 8,
              },
            },
          },
        },
      ],
    };
  }
  pchart3(data: any) {
    let that = this
    this.chartOptions2 = {
      series: data,
      legend: {
        show: false,
        position: 'right',
        itemMargin: {
          horizontal: 5,
          vertical: 15,
        },
      },
      plotOptions: {
        pie: {
          offsetX: 0,
          offsetY: 0,
          dataLabels: {
            offset: -15,
          },
        },
      },
      dataLabels: {
        enabled: true,
        textAnchor: 'middle',
        distributed: false,
      },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 0,
        dashArray: 0,
      },
      chart: {
        width: 480,
        height: 190,
        type: 'pie',
        events: {
          legendClick: function (chartContext: any, seriesIndex: any, config: any) {
            that.goToUrl2(seriesIndex)
          }
        }
      },
      colors: ['#FFB240', '#D7D7D7', '#FF6854'],
      labels: ['Online DP', 'Suspended', 'Offline DP'],
      responsive: [
        {
          breakpoint: 1180,
          options: {
            chart: {
              height: 340,
              width: 240,
            },
            legend: {

              position: 'bottom',
              itemMargin: {
                horizontal: 5,
                vertical: 10,
              },
            },
          },
        },
      ],
    };
  }

  assgnedOrder(data: any) {
    this.chartOptionAssigned = {
      series: [{
        data: data,
        name: "Assigned",
      }],
      colors: ['#FFB240'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },

        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },

      },


      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
          axisBorder: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
        },
      },
      legend: {
        show: true,
        position: 'right',
        itemMargin: {
          horizontal: 5,
          vertical: 0,
        },

      },




      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },

        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },

      },
    };
  }

  unAssgnedOrder(data: any) {
    this.chartOptionUnAssigned = {
      series: [{
        data: data,
        name: "Unassigned",
      }],
      colors: ['#D7D7D7'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },

        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
          axisBorder: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,

        },
      },
      legend: {
        show: true,
        position: 'right',
        itemMargin: {
          horizontal: 5,
          vertical: 0,
        },
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };
  }
  activeOrder(data: any) {
    this.chartOptionActive = {
      series: [{
        data: data,
        name: "Active",
      }],
      colors: ['#5498FF'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
        },
      },
      legend: {
        show: true,
        position: 'right',
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };
  }

  CompletedOrder(data: any) {
    this.chartOptionCompleted = {
      series: [{
        data: data,
        name: "Completed",
      }],
      colors: ['#22B46E'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,

        },
      },
      legend: {
        show: true,
        position: 'right',
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };
  }

  activeClient(data: any) {
    this.chartActiveClient = {

      series: [{
        data: data,
        name: "Active Clients",
      }],

      colors: ['#FFC940'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
        },
      },
      legend: {
        show: true,
        position: 'right',
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };

  }

  inActiveClient(data: any) {
    this.chartInActiveClient = {
      series: [{
        data: data,
        name: "Inactive Clients",
      }],

      colors: ['#DFDFDF'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
        },
      },
      legend: {
        show: true,
        position: 'right',
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };

  }

  onlineDP(data: any) {
    this.chartOnlineDp = {
      series: [{
        data: data,
        name: "Online Dp",
      }],
      colors: ['#FFB240'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,

        },
      },
      legend: {
        show: true,
        position: 'right',
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };

  }

  suspendedDp(data: any) {
    this.chartSuspendedDP = {
      series: [{
        data: data,
        name: "Suspended Dp",
      }],
      colors: ['#D7D7D7'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,

        },
      },
      legend: {
        show: true,
        position: 'right',
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };

  }

  offlineDp(data: any) {
    this.chartOfflineDp = {
      series: [{
        data: data,
        name: "Offline Dp",
      }],
      colors: ['#FF6854'],
      chart: {
        height: 65,
        width: 120,
        type: 'line',
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
          tools: {
            download: false,
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      labels: { enabled: false },
      stroke: {
        show: true,
        curve: 'smooth',
        lineCap: 'butt',
        colors: undefined,
        width: 2,
        dashArray: 0,
      },
      grid: {
        column: {
          colors: ['black', 'solid'],
        },
        xaxis: {
          lines: {
            show: false,
          },
        },
        yaxis: {
          lines: {
            show: false,
          },
        },
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
          // left: 40,
        },
      },
      legend: {
        show: true,
        position: 'right',
      },
      xaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
        axisTicks: {
          show: false,
        },
      },
      yaxis: {
        labels: { show: false },
        tooltip: {
          enabled: false,
        },
      },
    };

  }

  subadmin() {
    this.router.navigate(['subadmin']);
  }

  ordersPage() {
    this.router.navigate(['/dashboard/ordercomponent/1/1/1']);
  }
  dpPage() {
    this.router.navigate(['/dashboard/ordercomponent/3/1/1']);
  }
  clientPage() {
    this.router.navigate(['/dashboard/ordercomponent/2/1/1']);
  }


  goToUrl(index: any) {
    this.router.navigate([`/dashboard/ordercomponent/1/1/${index}`])
  }

  goToUrl1(index: any) {
    this.router.navigate([`/dashboard/ordercomponent/2/1/${index}`]);

  }

  goToUrl2(index: any) {
    this.router.navigate([`/dashboard/ordercomponent/3/1/${index}`])
  }

}
