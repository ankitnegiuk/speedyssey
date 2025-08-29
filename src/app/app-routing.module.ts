import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddBannerComponent } from './components/banners/add-banner/add-banner.component';
import { BannerListComponent } from './components/banners/banner-list/banner-list.component';
import { UnPickedComponent } from './components/corporate-account/corporate-account/un-picked/un-picked.component';
import { SubadminFormComponent } from './components/dashboard/subAdmin/subadmin-form/subadmin-form.component';
import { SubadminComponent } from './components/dashboard/subAdmin/subadmin/subadmin.component';
import { DpCalenderComponent } from './components/dp-calender/dp-calender/dp-calender.component';
import { GuidelineComponent } from './components/guidelines/guideline/guideline.component';
import { PayoutDetailComponent } from './components/paypal-appeal/payout-detail/payout-detail.component';
import { PaypalAppealComponent } from './components/paypal-appeal/paypal-appeal/paypal-appeal.component';
import { PricingModalComponent } from './components/pricing/pricing-modal/pricing-modal.component';
import { PromotionListComponent } from './components/promotions/promotion-list/promotion-list.component';
import { PromotionLogComponent } from './components/promotions/promotion-log/promotion-log.component';
import { PushNotificationsComponent } from './components/push-notifications/push-notifications.component';
import { RefundListComponent } from './components/refund/refund-list/refund-list.component';
import { NonregisteredReviewComponent } from './components/reviews/nonregistered-review/nonregistered-review.component';
import { RegisteredReviewComponent } from './components/reviews/registered-review/registered-review.component';
import { SupportComponent } from './components/support/support.component';
import { AuthguardGuard } from './services/auth/authguard.guard';

const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'subadmin', component: SubadminComponent, canActivate: [AuthguardGuard], },
  { path: 'subadminform/:id', component: SubadminFormComponent, canActivate: [AuthguardGuard], },
  { path: 'refund', component: RefundListComponent, canActivate: [AuthguardGuard], },
  { path: 'unpicked', component: UnPickedComponent, canActivate: [AuthguardGuard], },
  { path: 'dpcalender', component: DpCalenderComponent, canActivate: [AuthguardGuard], },
  { path: 'payoutappeal', component: PaypalAppealComponent, canActivate: [AuthguardGuard], },
  { path: 'payoutdetail/:id', component: PayoutDetailComponent, canActivate: [AuthguardGuard], },
  { path: 'pricing', component: PricingModalComponent, canActivate: [AuthguardGuard], },
  { path: 'bannerlist', component: BannerListComponent, canActivate: [AuthguardGuard], },
  { path: 'addbanner/:id/:type', component: AddBannerComponent, canActivate: [AuthguardGuard], },
  { path: 'promotionlist', component: PromotionListComponent, canActivate: [AuthguardGuard], },
  { path: 'promotionlogs', component: PromotionLogComponent, canActivate: [AuthguardGuard], },
  { path: 'review', component: RegisteredReviewComponent, canActivate: [AuthguardGuard], },
  { path: 'review1', component: NonregisteredReviewComponent, canActivate: [AuthguardGuard], },
  { path: 'guideline', component: GuidelineComponent, canActivate: [AuthguardGuard], },
  { path: 'support', component: SupportComponent, canActivate: [AuthguardGuard], },
  { path: 'notification', component: PushNotificationsComponent, canActivate: [AuthguardGuard], },

  // lazy loading
  { path: 'login', loadChildren: () => import('./components/login/login.module').then(m => m.LoginModule) },
  { path: 'corporate-account', loadChildren: () => import('./components/corporate-account/corporate.module').then(m => m.CorporateModule), canActivate: [AuthguardGuard] },
  { path: 'onboarding', loadChildren: () => import('./components/DP-onboarding/onboarding.module').then(m => m.OnboardingModule), canActivate: [AuthguardGuard] },
  { path: 'registration', loadChildren: () => import('./components/DP-Registration/registration.module').then(m => m.RegistrationModule), canActivate: [AuthguardGuard] },
  { path: 'dashboard', loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule), canActivate: [AuthguardGuard] },
  { path: 'dpstatus', loadChildren: () => import('./components/Dp-status/dpstatus.module').then(m => m.DpstatusModule), canActivate: [AuthguardGuard] },
  { path: 'dpWallet', loadChildren: () => import('./components/dp-wallet/dp-wallet.module').then(m => m.DpWalletModule), canActivate: [AuthguardGuard] },


];

@NgModule({

  imports: [RouterModule.forRoot(routes, { useHash: true }),],

  exports: [RouterModule],
})
export class AppRoutingModule { }
