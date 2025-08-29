import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import *  as CryptoJS from 'crypto-js';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl: string = environment.baseUrl
  key: any = 'ADFERETETADTE'

  constructor(
    private httpClient: HttpClient,
    private spinner: NgxSpinnerService,
  ) { }


  getToken() {
    return localStorage.getItem('token')
  }

  encrypt(txt: string): string {
    return CryptoJS.AES.encrypt(txt, this.key).toString();
  }

  decrypt(txtToDecrypt: string) {
    return CryptoJS.AES.decrypt(txtToDecrypt, this.key).toString(CryptoJS.enc.Utf8);
  }

  //********** Api Requests************

  getRequest(url: any) {
    return this.httpClient.get(this.baseUrl + url);

  }


  postRequest(url: any, data: any) {
    return this.httpClient.post(this.baseUrl + url, data)
  }


  putRequest(url: any, data: any) {
    return this.httpClient.put(this.baseUrl + url, data)
  }


  deleteRequest(url: any) {
    return this.httpClient.delete(this.baseUrl + url)
  }


  private data: undefined;

  setData(data: any) {
    this.data = data;
  }

  getData() {
    let temp = this.data;
    this.clearData();
    return temp;
  }

  clearData() {
    this.data = undefined;
  }

  // download Image of support chatbox
  download(img: any) {
    const imgUrl = img;
    const imgName = imgUrl.substr(imgUrl.lastIndexOf("/") + 1);
    this.httpClient.get(imgUrl, { responseType: "blob" as "json" }).subscribe({
      next: (res: any) => {
        const file = new Blob([res], { type: res.type });
        const blob = window.URL.createObjectURL(file);
        const link = document.createElement("a");
        link.href = blob;
        link.download = imgName;

        // Version link.click() to work at firefox
        link.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            view: window
          })
        );

        setTimeout(() => {
          // firefox
          window.URL.revokeObjectURL(blob);
          link.remove();
        }, 100);

        this.spinner.hide();

      }, error: (err: any) => {
        console.log(err);
      }
    })
  }


}
