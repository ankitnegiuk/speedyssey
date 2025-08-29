import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class AuthguardGuard implements CanActivate {
  constructor(
    private router: Router
  ) { }


  canActivate(): boolean {
    if (this.loggedIn()) {
      return true
    } else {
      this.router.navigate(['/login'])
      return false
    }
  }


  loggedIn() {
    return localStorage.getItem('token')
  }

}
