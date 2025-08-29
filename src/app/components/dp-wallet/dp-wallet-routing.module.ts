import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PayoutDashboardComponent } from './payout-dashboard/payout-dashboard.component';
import { AuthguardGuard } from 'src/app/services/auth/authguard.guard';
import { DriverWalletComponent } from './driver-wallet/driver-wallet.component';

const routes: Routes = [
  { path: 'driverwallet', component: DriverWalletComponent, canActivate: [AuthguardGuard], },
  { path: 'payoutdashboard/:id', component: PayoutDashboardComponent, canActivate: [AuthguardGuard], },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DpWalletRoutingModule { }
