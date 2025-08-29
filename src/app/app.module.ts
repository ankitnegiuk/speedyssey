import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { NavbarModule } from './shared/navbar/navbar.module';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
// import { SidebarModule } from './shared/sidebar/sidebar.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
// import { ChartsModule } from 'ng2-charts';
import { MatTableModule } from '@angular/material/table';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { RefundListComponent } from './components/refund/refund-list/refund-list.component';
import { DpDashboardComponent } from './components/Dp-status/dp-dashboard/dp-dashboard.component';
import { DpOnboardingComponent } from './components/DP-onboarding/dp-onboarding/dp-onboarding.component';
import { AboutDpComponent } from './components/DP-Registration/about-dp/about-dp.component';
import { DpRegistrationComponent } from './components/DP-Registration/dp-registration/dp-registration.component';
import { DpStatusComponent } from './components/Dp-status/dp-status/dp-status.component';
import { DeliveryPartnerComponent } from './components/dashboard/delivery-Partner/delivery-partner/delivery-partner.component';
import { DpInfoComponent } from './components/dashboard/delivery-Partner/dp-info/dp-info.component';
// import { InactiveClientComponent } from './components/dashboard/clients/inactive-client/inactive-client.component';
import { UnassignDeliverydetailsComponent } from './components/dashboard/orders/unassign-order/unassign-deliverydetails/unassign-deliverydetails.component';
// import { ActiveClientComponent } from './components/dashboard/clients/active-client/active-client.component';
import { AssignDPComponent } from './components/dashboard/orders/assign-dp/assign-dp.component';
import { ClientComponent } from './components/dashboard/clients/client/client.component';
import { OrderPickupdetailsComponent } from './components/dashboard/orders/assigned-orders/order-pickupdetails/order-pickupdetails.component';
import { UnassignPickupdetailsComponent } from './components/dashboard/orders/unassign-order/unassign-pickupdetails/unassign-pickupdetails.component';
import { AssignedOrdersComponent } from './components/dashboard/orders/assigned-orders/assigned-orders.component';
import { OrderDeliveryDetailsComponent } from './components/dashboard/orders/assigned-orders/order-delivery-details/order-delivery-details.component';
import { DashboardOrderComponent } from './components/dashboard/dashboard-menu/dashboard-order/dashboard-order.component';
import { SubadminComponent } from './components/dashboard/subAdmin/subadmin/subadmin.component';
import { SubadminFormComponent } from './components/dashboard/subAdmin/subadmin-form/subadmin-form.component';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CorporateAccountComponent } from './components/corporate-account/corporate-account/corporate-account.component';
import { BasicInfoComponent } from './components/corporate-account/basic-info/basic-info.component';
import { DpCalenderComponent } from './components/dp-calender/dp-calender/dp-calender.component';
import { MatNativeDateModule } from '@angular/material/core';
import { PaypalAppealComponent } from './components/paypal-appeal/paypal-appeal/paypal-appeal.component';
import { PayoutDetailComponent } from './components/paypal-appeal/payout-detail/payout-detail.component';
import { DriverWalletComponent } from './components/dp-wallet/driver-wallet/driver-wallet.component';
import { PayoutDashboardComponent } from './components/dp-wallet/payout-dashboard/payout-dashboard.component';
import { PricingModalComponent } from './components/pricing/pricing-modal/pricing-modal.component';
import { BannerListComponent } from './components/banners/banner-list/banner-list.component';
import { AddBannerComponent } from './components/banners/add-banner/add-banner.component';
import { PromotionListComponent } from './components/promotions/promotion-list/promotion-list.component';
import { PromotionLogComponent } from './components/promotions/promotion-log/promotion-log.component';

import { CreatePromoComponent } from './components/promotions/create-promo/create-promo.component';

import { RegisteredReviewComponent } from './components/reviews/registered-review/registered-review.component';
import { NonregisteredReviewComponent } from './components/reviews/nonregistered-review/nonregistered-review.component';
import { GuidelineComponent } from './components/guidelines/guideline/guideline.component';
import { SupportComponent } from './components/support/support.component';
import { PushNotificationsComponent } from './components/push-notifications/push-notifications.component';
import { PhoneLoginComponent } from './components/login/phone-login/phone-login.component';
import { VerifyPhoneComponent } from './components/login/verify-phone/verify-phone.component';
import { ChangePasswordComponent } from './components/login/change-password/change-password.component';
import { NgxIntlTelInputModule } from 'ngx-intl-tel-input';
import { AssignOrdersDialogComponent } from './components/dashboard/orders/assign-dp/assign-orders-dialog/assign-orders-dialog.component';
import { ToThirdPartyDialogComponent } from './components/DP-Registration/about-dp/to-third-party-dialog/to-third-party-dialog.component';
import { DetaileApprovedComponent } from './components/DP-Registration/about-dp/detaile-approved/detaile-approved.component';
import { GenerateNotificationComponent } from './components/DP-Registration/about-dp/detaile-approved/generate-notification/generate-notification.component';
import { DpOnboardingDocumentComponent } from './components/DP-onboarding/dp-onboarding-document/dp-onboarding-document.component';
import { AgmCoreModule } from '@agm/core';
import { SummaryCAComponent } from './components/corporate-account/basic-info/summary-ca/summary-ca.component';
import { MatStepperModule } from '@angular/material/stepper';
import { PasswordProtectDialogComponent } from './components/pricing/password-protect-dialog/password-protect-dialog.component';
import { ContinueWithEmailDialogComponent } from './components/pricing/password-protect-dialog/continue-with-email-dialog/continue-with-email-dialog.component';
import { VerifyEmailComponent } from './components/pricing/password-protect-dialog/continue-with-email-dialog/verify-email/verify-email.component';
import { SetPasswordComponent } from './components/pricing/password-protect-dialog/continue-with-email-dialog/verify-email/set-password/set-password.component';
import { BankInfoComponent } from './components/dp-wallet/payout-dashboard/bank-info/bank-info.component';
import { SendMoneyComponent } from './components/dp-wallet/payout-dashboard/bank-info/send-money/send-money.component';
import { TransactionHistoryComponent } from './components/dp-wallet/payout-dashboard/transaction-history/transaction-history.component';
import { UnPickedComponent } from './components/corporate-account/corporate-account/un-picked/un-picked.component';
import { MiltipleDeliveryComponent } from './components/dashboard/orders/assign-dp/miltiple-delivery/miltiple-delivery.component';
import { ReturnToAdminComponent } from './components/dashboard/orders/assign-dp/miltiple-delivery/return-to-admin/return-to-admin.component';
import { SuspendedDPComponent } from './components/dashboard/delivery-Partner/delivery-partner/suspended-dp/suspended-dp.component';
import { OfflineDpComponent } from './components/dashboard/delivery-Partner/delivery-partner/offline-dp/offline-dp.component';
import { UserProfileComponent } from './components/dashboard/user-profile/user-profile.component';
import { GenerateNotification2Component } from './components/DP-Registration/about-dp/detaile-approved/generate-notification2/generate-notification2.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { PendingDPRComponent } from './components/DP-Registration/dp-registration/pending-dpr/pending-dpr.component';
import { ApprovedDPRComponent } from './components/DP-Registration/dp-registration/approved-dpr/approved-dpr.component';
import { RejectedDPRComponent } from './components/DP-Registration/dp-registration/rejected-dpr/rejected-dpr.component';
import { PendingDPOComponent } from './components/DP-onboarding/dp-onboarding/pending-dpo/pending-dpo.component';
import { ApprovedDPOComponent } from './components/DP-onboarding/dp-onboarding/approved-dpo/approved-dpo.component';
import { RejectedDPOComponent } from './components/DP-onboarding/dp-onboarding/rejected-dpo/rejected-dpo.component';
import { CalenderComponent } from './components/dp-wallet/driver-wallet/calender/calender.component';
import { ReceiptComponent } from './components/dashboard/orders/assign-dp/receipt/receipt.component';
import { TransferCompleteComponent } from './components/dp-wallet/payout-dashboard/bank-info/send-money/transfer-complete/transfer-complete.component';
import { DetailRejectedComponent } from './components/DP-Registration/about-dp/detail-rejected/detail-rejected.component';
import { CorporateExcelComponent } from './components/corporate-account/corporate-account/corporate-excel/corporate-excel.component';
import { SendRecieptComponent } from './components/dashboard/orders/assign-dp/receipt/send-reciept/send-reciept.component';
import { DpDashboard2Component } from './components/Dp-status/dp-dashboard2/dp-dashboard2.component';
import { PaymentCompletedComponent } from './components/corporate-account/corporate-account/payment-completed/payment-completed.component';
import { QrCodeComponent } from './components/corporate-account/corporate-account/qr-code/qr-code.component';
import { LabelLayoutComponent } from './components/corporate-account/corporate-account/label-layout/label-layout.component';

import { AgmDirectionModule } from 'agm-direction';
import { InterceptorInterceptor } from './services/interceptor/interceptor.interceptor';
import { AuthguardGuard } from './services/auth/authguard.guard';
import { ToastrModule } from 'ngx-toastr';
import { ValidateEqualModule } from 'ng-validate-equal';
import { NgxSpinnerModule } from "ngx-spinner";
import { ForgotPasswordComponent } from './components/login/phone-login/forgot-password/forgot-password.component';
import { ForgotVarifyComponent } from './components/login/phone-login/forgot-password/forgot-varify/forgot-varify.component';
import { ForgetPassChangeComponent } from './components/login/phone-login/forgot-password/forgot-varify/forget-pass-change/forget-pass-change.component';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { environment } from 'src/environments/environment';

import { DatePipe } from '@angular/common';
import { NgOtpInputModule } from "ng-otp-input";
import { ActivePickupDetailsComponent } from './components/dashboard/orders/active-orders/active-pickup-details/active-pickup-details.component';
import { ActiveDeliveryDetailsComponent } from './components/dashboard/orders/active-orders/active-delivery-details/active-delivery-details.component';
import { CompletedDeliveryDetailsComponent } from './components/dashboard/orders/completed-orders/completed-delivery-details/completed-delivery-details.component';
import { CompletedPickupDetailsComponent } from './components/dashboard/orders/completed-orders/completed-pickup-details/completed-pickup-details.component';

import { MatExpansionModule } from '@angular/material/expansion';
import { AllDpMapComponent } from './components/dashboard/orders/all-dp-map/all-dp-map.component';
import { AddFaqComponent } from './components/guidelines/add-faq/add-faq.component';
import { DpGeoPositionComponent } from './components/dashboard/delivery-Partner/delivery-partner/dp-geo-position/dp-geo-position.component';
import { PickerModule } from '@ctrl/ngx-emoji-mart';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { SocketService } from './services/socket/socket.service';
import { EditPriceDialogComponent } from './components/pricing/edit-price-dialog/edit-price-dialog.component';
import { ImageDialogComponent } from './components/image-dialog/image-dialog.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { ConfirmationDialogComponent } from './components/DP-Registration/confirmation-dialog/confirmation-dialog.component';
import { OrderImageDialogComponent } from './components/order-image-dialog/order-image-dialog.component';
import { OwlDateTimeModule, OwlNativeDateTimeModule } from 'ng-pick-datetime';
import { SuspendDialogComponent } from './components/dashboard/clients/suspend-dialog/suspend-dialog.component';
import { PickUpFailedComponent } from './components/dashboard/orders/cancelled-order/pick-up-failed/pick-up-failed.component';
import { DropOffFailedComponent } from './components/dashboard/orders/cancelled-order/drop-off-failed/drop-off-failed.component';
import { QRCodeModule } from 'angularx-qrcode';
import { WaitingForResolution1Component } from './components/refund/waiting-for-resolution1/waiting-for-resolution1.component';
import { CorporateModule } from './components/corporate-account/corporate.module';
import { OnboardingModule } from './components/DP-onboarding/onboarding.module';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,

    DashboardComponent,

    SubadminComponent,
    SubadminFormComponent,
    SubadminComponent,
    DashboardOrderComponent,
    OrderDeliveryDetailsComponent,
    AssignedOrdersComponent,
    UnassignPickupdetailsComponent,
    OrderPickupdetailsComponent,
    ClientComponent,
    AssignDPComponent,
    // ActiveClientComponent,
    UnassignDeliverydetailsComponent,
    DpInfoComponent,
    DeliveryPartnerComponent,
    DpStatusComponent,
    DpRegistrationComponent,
    AboutDpComponent,
    DpOnboardingComponent,
    DpDashboardComponent,
    RefundListComponent,
    CorporateAccountComponent,
    BasicInfoComponent,
    DpCalenderComponent,
    PaypalAppealComponent,
    PayoutDetailComponent,
    DriverWalletComponent,
    PayoutDashboardComponent,
    PricingModalComponent,
    BannerListComponent,

    AddBannerComponent,
    PromotionListComponent,
    PromotionLogComponent,

    CreatePromoComponent,

    RegisteredReviewComponent,
    NonregisteredReviewComponent,
    GuidelineComponent,
    SupportComponent,
    DetailRejectedComponent,
    PushNotificationsComponent,
    PhoneLoginComponent,
    VerifyPhoneComponent,
    ChangePasswordComponent,
    AssignOrdersDialogComponent,
    ToThirdPartyDialogComponent,
    DetaileApprovedComponent,
    GenerateNotificationComponent,
    DpOnboardingDocumentComponent,
    SummaryCAComponent,
    PasswordProtectDialogComponent,
    ContinueWithEmailDialogComponent,
    VerifyEmailComponent,
    SetPasswordComponent,
    BankInfoComponent,
    SendMoneyComponent,
    TransactionHistoryComponent,
    UnPickedComponent,
    MiltipleDeliveryComponent,
    ReturnToAdminComponent,
    SuspendedDPComponent,
    OfflineDpComponent,
    UserProfileComponent,
    GenerateNotification2Component,
    PendingDPRComponent,
    ApprovedDPRComponent,
    RejectedDPRComponent,
    PendingDPOComponent,
    ApprovedDPOComponent,
    RejectedDPOComponent,
    CalenderComponent,
    ReceiptComponent,
    SidebarComponent,
    TransferCompleteComponent,
    WaitingForResolution1Component,
    CorporateExcelComponent, SendRecieptComponent,
    DpDashboard2Component, PaymentCompletedComponent, QrCodeComponent, LabelLayoutComponent,
    ForgotPasswordComponent, ForgotVarifyComponent, ForgetPassChangeComponent, ActivePickupDetailsComponent, ActiveDeliveryDetailsComponent, CompletedDeliveryDetailsComponent, CompletedPickupDetailsComponent, AllDpMapComponent, AddFaqComponent, DpGeoPositionComponent, EditPriceDialogComponent, ImageDialogComponent, ConfirmationDialogComponent, OrderImageDialogComponent, SuspendDialogComponent, PickUpFailedComponent, DropOffFailedComponent,

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    NgxMaterialTimepickerModule,
    NgOtpInputModule,
    //  ChartsModule,
    MatTableModule,
    HttpClientModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatIconModule,
    MatMenuModule,
    QRCodeModule,
    MatDialogModule,
    MatSelectModule,
    NavbarModule,
    NgxExtendedPdfViewerModule,
    // SidebarModule,
    BrowserAnimationsModule,
    NgbModule,
    MatSortModule,
    NgApexchartsModule,
    ToastrModule.forRoot({
      preventDuplicates: true,
      timeOut: 1500
    }),


    NgxIntlTelInputModule,
    AgmCoreModule.forRoot({
      apiKey: environment.mapApi,
      libraries: ['places']
    }),
    AgmDirectionModule,
    MatStepperModule,
    NgApexchartsModule,
    ValidateEqualModule,
    NgxSpinnerModule,
    MatExpansionModule,
    PickerModule,
    CalendarModule.forRoot({ provide: DateAdapter, useFactory: adapterFactory }),
    PdfViewerModule,
    OwlDateTimeModule,
    OwlNativeDateTimeModule,
    OnboardingModule,
    CorporateModule

  ],

  providers: [
    SocketService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: InterceptorInterceptor,
      multi: true
    },
    AuthguardGuard,
    DatePipe
  ],

  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})
export class AppModule { }
