import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthguardGuard } from 'src/app/services/auth/authguard.guard';
import { DashboardComponent } from './dashboard.component';
import { DashboardOrderComponent } from './dashboard-menu/dashboard-order/dashboard-order.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { AssignDPComponent } from './orders/assign-dp/assign-dp.component';

const routes: Routes = [
  { path: '', component: DashboardComponent, canActivate: [AuthguardGuard], },
  { path: 'ordercomponent/:id/:type/:index', component: DashboardOrderComponent },
  { path: 'userProfile/:id', component: UserProfileComponent, canActivate: [AuthguardGuard], },
  { path: 'assigndp/:type', component: AssignDPComponent, canActivate: [AuthguardGuard], },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
