import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import * as _ from 'lodash';
import { HttpClient } from '@angular/common/http';
import { ExcelService } from 'src/app/services/excel/excel.service';
import * as Excel from "exceljs";
import * as XLSX from 'xlsx';
import { ApiService } from 'src/app/services/api.service';
import { ApiUrl } from 'src/app/services/apiUrl';
import { MatDialogRef } from '@angular/material/dialog';
import { MapsAPILoader } from '@agm/core';
import * as moment from 'moment';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-corporate-excel',
  templateUrl: './corporate-excel.component.html',
  styleUrls: ['./corporate-excel.component.scss']
})
export class CorporateExcelComponent implements OnInit {

  @ViewChild('UploadFileInput', { static: false })
  uploadFileInput!: ElementRef;
  submitBtn: boolean = false;

  fileInputLabel: any;
  fileUploadForm: any;
  corporateArr: any
  vechiles: any
  distance: any = []
  distanceArr: any = []
  constructor(
    private http: HttpClient,
    private toastr: ToastrService,
    private excelService: ExcelService,
    private service: ApiService,
    private dialogRef: MatDialogRef<CorporateExcelComponent>,
    private mapsAPILoader: MapsAPILoader,
    private spinner: NgxSpinnerService

  ) {

  }

  checked: any = 'false'
  fileName: any = 'Corporate.xlxs'

  file1: any
  file: any

  ngOnInit(): void {
    this.fileUploadForm = {
      myfile: ''
    }



    this.service.getRequest(ApiUrl.pricing).subscribe((res: any) => {

      this.vechiles = res.data;

    })


  }


  rejectedData: any[] = [];
  vehicleType: any

  addFile(ev: any) {
    this.spinner.show()
    setTimeout(() => {
      this.spinner.hide()
    }, 1000)

    this.rejectedData = [];
    this.corporateArr = [];
    let workBook: any;
    let jsonData: any;
    const reader = new FileReader();
    const file = ev.target.files[0];

    reader.onload = (event) => {
      const data = reader.result;
      workBook = XLSX.read(data, { type: 'binary' });
      jsonData = workBook.SheetNames.reduce((initial: any, name: any) => {
        const sheet = workBook.Sheets[name];
        initial[name] = XLSX.utils.sheet_to_json(sheet);
        return initial;
      }, {});
      const dataString = JSON.stringify(jsonData);


      jsonData.S0223.shift()


      let arr1: any = jsonData.S0223.filter((c: any) => c.__EMPTY_1 && c.__EMPTY_2 && c.__EMPTY_3
        && c.__EMPTY_8 && c.__EMPTY_9 && c.__EMPTY_10 && c.__EMPTY_11 && c.__EMPTY_12 && c.__EMPTY_13 && c.__EMPTY_16 && c.__EMPTY_17
        && c.__EMPTY_18 && c.__EMPTY_19 && c.__EMPTY_20 && c.__EMPTY_21 && c.__EMPTY_22 && c.__EMPTY_23 && c.__EMPTY_26 && c.__EMPTY_27
        && c.__EMPTY_28 && c.__EMPTY_29 && c.__EMPTY_30)

      arr1.shift()
      arr1.shift()
      console.log(arr1, "check excel response")
      let corporateArr: any = []
      arr1.map((arr: any) => {
        corporateArr.push({
          pickUp: {
            customerNo: arr.__EMPTY_1,
            firstName: arr.__EMPTY_2,
            itemName: arr.__EMPTY_3,
            enterStreetAddress: arr.__EMPTY_13,
            houseNo: arr.__EMPTY_14,
            unitNo: arr.__EMPTY_15,
            city: arr.__EMPTY_16,
            postalCode: arr.__EMPTY_17,
            province: arr.__EMPTY_18,
            phone: Number(arr.__EMPTY_19),
            senderEmail: arr.__EMPTY_20,
            description: arr.__EMPTY_21,
            remarks: arr._EMPTY_21
          },
          dropOff: {
            quantity: arr.__EMPTY_6,
            weight: arr.__EMPTY_7,
            length: arr.__EMPTY_8,
            width: arr.__EMPTY_9,
            height: arr.__EMPTY_10,
            totalVolume: arr.__EMPTY_11,
            totalWeight: arr.__EMPTY_12,
            firstName: arr.__EMPTY_22,
            itemName: arr.__EMPTY_3,
            enterStreetAddress: arr.__EMPTY_23,
            houseNo: arr.__EMPTY_24,
            unitNo: arr.__EMPTY_25,
            city: arr.__EMPTY_26,
            postalCode: arr.__EMPTY_27,
            province: arr.__EMPTY_28,
            phone: Number(arr.__EMPTY_29),
            recieverEmail: arr.__EMPTY_30,
            remarks: arr.__EMPTY_31,
            description: arr.___EMPTY_31
          },
        })
      })

      const tomorrow: any = new Date()
      var datee = moment(tomorrow).format('DDMMYY')



      var batchorderno = `${corporateArr[0].pickUp.customerNo}-${datee}`

      this.vehicleType = this.vechiles[2]
      var origin: any = []
      var destination: any = []
      corporateArr.map((d: any) => {
        origin.push(
          `${d.dropOff.enterStreetAddress} ${d?.dropOff?.city} ${d?.dropOff?.postalCode} ${d?.dropOff?.province}`
        )
        destination.push(`${d.dropOff.enterStreetAddress} ${d?.dropOff?.city} ${d?.dropOff?.postalCode} ${d?.dropOff?.province}`)
      })

      this.mapsAPILoader.load().then(() => {
        const geoCoder = new google.maps.Geocoder();
        const gService = new google.maps.DistanceMatrixService();
        origin.unshift(`${corporateArr[0]?.pickUp?.enterStreetAddress} ${corporateArr[0]?.pickUp?.city} ${corporateArr[0]?.pickUp?.postalCode} ${corporateArr[0]?.pickUp?.province}`)
        const request = {
          origins: origin,
          destinations: destination,
          travelMode: google.maps.TravelMode.DRIVING,
          unitSystem: google.maps.UnitSystem.METRIC,
          avoidHighways: false,
          avoidTolls: false
        }
        gService.getDistanceMatrix(request, (res: any) => {
          if (res) {
            res.rows.map((c: any, i: any) => {
              c.elements.map((d: any, index: any) => {
                if (d.distance.value != 0) {
                  d.index = i
                  d.origin = origin[i]
                  d.destination = destination[index]

                }
              })
            })

            res.rows.map((c: any) => {
              c.elements.sort(function (a: any, b: any) {
                return a.distance.value - b.distance.value
              })
            })

            let firstP: any

            res.rows.map((c: any, i: any) => {
              c.elements.map((d: any, index: any) => {
                this.distance.push(d)
              })
            })


            firstP = this.distance[0]

            this.distanceArr.push(this.distance[0])

            for (let i = 0; i < origin.length; i++) {
              let a = this.distance.filter((c: any) => c.origin == firstP.destination)
              a.map((g: any) => {
                let ind = this.distanceArr.findIndex((f: any) => g.index == f.index && firstP.destination == f.destination || g.destination == f.origin)
                if (ind > -1) {
                } else {
                  this.distanceArr.push(g)
                  firstP = ``
                  firstP = g
                }
              })

            }

            this.distanceArr.map((d: any, ind: any) => {
              let corpArr = corporateArr.find((c: any) => d.destination == `${c.dropOff.enterStreetAddress} ${c?.dropOff?.city} ${c?.dropOff?.postalCode} ${c?.dropOff?.province}`)
              corpArr.dropOff.distance = d.distance.text
              corpArr.dropOff.time = d.duration.text
              corpArr.batchOrderNo = batchorderno
              corpArr.vehicleType = this.vehicleType._id
              this.corporateArr.push(corpArr)
            })

          }
        })
      })


    }

    reader.readAsBinaryString(file);
    this.fileName = file.name

  }


  uploadFile() {
    if (!this.corporateArr && this.corporateArr.length) {
      this.toastr.error("Please add file to upload")
      return
    }
    var data = { data: this.corporateArr }
    this.service.postRequest(ApiUrl.uploadExcel, data).subscribe((res: any) => {
      if (res.success == false) {
        this.toastr.error(res.message)
      } else {
        this.toastr.success(res.message)
        this.dialogRef.close(res)
      }

    })
  }


  close() {
    var data = {}
    this.dialogRef.close(data)
  }



  checkValue(e: any) {
    let element: HTMLElement = document.querySelector('input[type="file"]') as HTMLElement;
    if (e.currentTarget.checked == true) {
      this.checked = 'true'
      element.click();

    } else {
      this.checked = 'false'
    }


  }



  // download sample excel file 
  downloadSampleFile(): void {

    this.excelService.exportAsExcelFile(this.workbookData, "Sample");
  }

  data1 = [
    {
      name: "Sample", //sheet1 with name data1
      values: [
        { header: "PickupCustomerNumber", value: "" },
        { header: "PickupUserName", value: "" },
        { header: "PickupLocation", value: "" },
        { header: "PickupLatitude", value: "" },
        { header: "PickupLongitude", value: "" },
        { header: "PickupHouseNumber", value: "" },
        { header: "PickupUnitNumber", value: "" },
        { header: "PickupCity", value: "" },
        { header: "PickupPostalCode", value: "" },
        { header: "PickupProvince", value: "" },
        { header: "PickupItemName", value: "" },
        { header: "PickupContactNumber", value: "" },
        { header: "PickupSenderEmail", value: "" },

        { header: "PickupRemarks", value: "" },

        // drop off location details
        { header: "DeliveryUserName", value: " " },
        { header: "DeliveryLocation", value: " " },
        { header: "DeliveryLatitude", value: " " },
        { header: "DeliveryLongitude", value: " " },
        { header: "DeliveryHouseNumber", value: "" },
        { header: "DeliveryUnitNumber", value: "" },
        { header: "DeliveryCity", value: "" },
        { header: "DeliveryPostalCode", value: "" },
        { header: "DeliveryProvince", value: "" },
        { header: "DeliveryItemName", value: "" },
        { header: "DeliveryContactNumber", value: "" },
        { header: "DeliveryReceiverEmail", value: "" },
        { header: "DeliveryRemarks", value: "" },
        { header: "Distance", value: "" },
        { header: "Cost", value: '' },
        { header: "VehicleType", value: [{ name: "Footer Bicycle" }, { name: "Car/Passenger Van" }, { name: "Cargo Van" }] },


      ]
    }
  ];

  data2 = this.transform(this.data1)

  transform(data: { name: any; values: any; }[]) {
    const noOfRowaToGenerate = 1;
    return data.map(({ name, values }) => {
      const headers = values.reduce((prev: any, next: { header: any; value: { name: any; }[]; }) =>
      ({
        ...prev, [next.header]: Array.isArray
          (next.value) ? next.value.map(({ name }) => name) : next.value
      }), {

      })

      return {
        workSheet: name,
        rows: Array(noOfRowaToGenerate).fill(headers)

      }
    })
  }

  workbookData = this.transform(this.data1)




}


