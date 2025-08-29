import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { LoginComponent } from './login.component';
import { ForgotPasswordComponent } from './phone-login/forgot-password/forgot-password.component';
import { ForgetPassChangeComponent } from './phone-login/forgot-password/forgot-varify/forget-pass-change/forget-pass-change.component';
import { ForgotVarifyComponent } from './phone-login/forgot-password/forgot-varify/forgot-varify.component';
import { PhoneLoginComponent } from './phone-login/phone-login.component';
import { VerifyPhoneComponent } from './verify-phone/verify-phone.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'loginWithPhone', component: PhoneLoginComponent, },
  { path: 'forgotpassword', component: ForgotPasswordComponent, },
  { path: 'forgetPasswordvarify/:code/:number', component: ForgotVarifyComponent, },
  { path: 'forgetPasswordChange/:num', component: ForgetPassChangeComponent, },
  { path: 'varifyPhone/:code/:number', component: VerifyPhoneComponent, },
  { path: 'changePassword', component: ChangePasswordComponent, },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
