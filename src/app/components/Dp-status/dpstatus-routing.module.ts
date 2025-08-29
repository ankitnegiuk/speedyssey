import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthguardGuard } from 'src/app/services/auth/authguard.guard';
import { DpDashboardComponent } from './dp-dashboard/dp-dashboard.component';
import { DpStatusComponent } from './dp-status/dp-status.component';

const routes: Routes = [
  { path: '', component: DpStatusComponent, canActivate: [AuthguardGuard], },
  { path: 'dpdashboard/:type/:id/:order', component: DpDashboardComponent, canActivate: [AuthguardGuard], },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DpstatusRoutingModule { }
