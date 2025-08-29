import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthguardGuard } from 'src/app/services/auth/authguard.guard';
import { DpRegistrationComponent } from './dp-registration/dp-registration.component';
import { AboutDpComponent } from './about-dp/about-dp.component';

const routes: Routes = [
  {
    path: 'dpregistration', component: DpRegistrationComponent, canActivate: [AuthguardGuard],
  },
  {
    path: 'aboutdp/:id', component: AboutDpComponent, canActivate: [AuthguardGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RegistrationRoutingModule { }
