import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { io } from 'socket.io-client';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SocketService {

  private socket: any


  constructor() {
    this.socket = io(environment.imageUrl);
  }

  connectSocket(){
    return this.socket;
  }

 

  sendData( key:any, values:any,){
  return  this.socket.emit(key, values);
  }


  
  receivedData(key:any) {
      return new Observable((Subscriber)=>{
        this.socket.on(key,(data:any)=>{
          Subscriber.next(data);
        })
      })
    
    //   return Observable.create((observer:any) => {
      //   this.socket.on(key, (data: any) => {
      //     console.log(data)
      //     observer.next(data);
      //   })
      // });
    
      }
    



}
