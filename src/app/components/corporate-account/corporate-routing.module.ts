import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CorporateAccountComponent } from './corporate-account/corporate-account.component';
import { AuthguardGuard } from 'src/app/services/auth/authguard.guard';
import { BasicInfoComponent } from './basic-info/basic-info.component';

const routes: Routes = [
  {
    path: '', component: CorporateAccountComponent, canActivate: [AuthguardGuard],
  },
  {
    path: 'basicinfo', component: BasicInfoComponent, canActivate: [AuthguardGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CorporateRoutingModule { }
