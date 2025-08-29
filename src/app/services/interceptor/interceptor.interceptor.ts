import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, tap } from 'rxjs/operators';
import { Observable } from 'rxjs/internal/Observable';
import { ApiService } from '../api.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';



@Injectable({
  providedIn: 'root'
})
export class InterceptorInterceptor implements HttpInterceptor {

  constructor(
    private apiService: ApiService,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService,
    private router: Router,
  ) { }


  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const token = this.apiService.getToken()

    const changedReq = req.clone({ headers: req.headers.set('Authorization', `${token}`) });

    return next.handle(changedReq).pipe(map((event: HttpEvent<any>) => {
      // console.log(event)
      if (event instanceof HttpResponse) {
        event = event.clone({ body: this.modifyBody(event.body) });
      }
      return event;
    }));



  }

  private modifyBody(body: any) {
    //  console.log(body.suspendedAdmin)
    if (body.suspendedAdmin == 1) {
      localStorage.clear();
      this.router.navigate(['/login']);
      this.toastr.error("Your Account Has Been Suspended")
    } else if (body.suspendedAdmin == 2) {
      localStorage.clear();
      this.router.navigate(['/login']);
      this.toastr.error("Your Authorization Token Has Been Expired . Please Login again")
    } else {

    }
  }

}
