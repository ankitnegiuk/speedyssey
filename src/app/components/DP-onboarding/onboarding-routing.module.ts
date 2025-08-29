import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthguardGuard } from 'src/app/services/auth/authguard.guard';
import { DpOnboardingDocumentComponent } from './dp-onboarding-document/dp-onboarding-document.component';
import { DpOnboardingComponent } from './dp-onboarding/dp-onboarding.component';

const routes: Routes = [
  { path: 'dponboarding', component: DpOnboardingComponent, canActivate: [AuthguardGuard], },
  { path: 'dponboardingDoc/:id', component: DpOnboardingDocumentComponent, canActivate: [AuthguardGuard], },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OnboardingRoutingModule { }
