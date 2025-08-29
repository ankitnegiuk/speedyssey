export class ApiUrl {
  public static chartData = 'chartdata';

  public static adminLogin = 'login';
  public static dashboard = 'dashboard';
  public static addSubAdmin = 'subadmin';
  public static getSubAdmin = 'subadminslist';

  public static savePhone = 'savephone';
  public static verifyNumber = 'verifynumber';
  public static changeTempPassword = 'changetemporarypassword';
  public static resendOtp = 'resendotp';

  public static forgetPassword = 'resetpassword';
  public static forgetPasswordVarify = 'resetverifyphone';
  public static changePassword = 'updatepassword';
  public static resendforgotOtp = 'resendforgototp';

  //subAdmin approved
  public static subAdminApproved = 'approved/';
  public static getSubAdminById = 'getadminbyid/';
  public static editSubAdmin = 'editadmin/';

  // Orders
  public static getassignedOrders = 'getassignorder';
  public static getunAssignedorder = 'getunassginorder';
  public static getactiveorder = 'getactiveorder';
  public static getcompletedorder = 'getcompleteorder';

  public static getOrderRemarks = 'remarkorder/';

  public static getOrderById = 'orderbyid/';

  public static getOrderByBatchOrder = 'batchorder/';

  public static assignOrderToDp = 'order/assigntodp';
  public static failedOrder = 'failedorder';
  public static missingOrder = 'missingorder';

  //  orders bY Date
  public static pickUpDetailsByDate = 'order/pickupbydate';
  public static deliveryDetailsByDate = 'order/dropoffbydate';

  // Clients
  public static allClients = 'clientlist';
  public static clientById = 'clientbyid/';
  public static clientOrderHistory = 'clientorderhistory';
  public static suspendCustomer = 'suspendcustomer';

  // Delivery Partners
  public static getonlineDp = 'onlinedp';
  public static getofflineDp = 'offlinedp';
  public static getSuspendDp = 'getsuspenddp';

  public static dpInfo = 'dpinfo/';
  public static registerdVehicle = 'registration/';

  public static suspendDp = 'suspenddp/';
  public static endSuspend = 'endsubscription/';

  // Dp Registration
  public static allDpRegistration = 'allregisterdp';
  public static dpRegistrationPending = 'registration/pending';
  public static dpRegistrationApproved = 'registration/approve';
  public static dpRegistrationReject = 'registration/reject';
  public static dpVehicleApprove: string = 'approveVehicle/';

  public static approveRegistration = 'registration/approve/';
  public static onholdRegistration = 'registration/onhold/';
  public static rejectRegistration = 'registration/reject/';

  public static sendApproveMail = '/send/approved/';
  public static sendRejectMail = 'send/rejected/';
  public static thirdPartyMail = 'thirdpartyemail';

  // Dp Onbording
  public static allDpOnbording = 'alldp';
  public static dpOnbordingPending = 'pendingdp';
  public static dpOnbordingApproved = 'approvedp';
  public static dpOnbordingReject = 'rejectdp';
  // for  approved(1) reject(2) and pending(0)
  public static documentApproved = 'documentstatus/';

  // Dp Status
  public static dpStatus = 'dpstatus';
  public static dpStatusByDate = 'dpfilterbydate';

  public static dpStatusDashboard = 'dpstatus/info';

  public static dpActiveStatus = 'dpactive';
  public static getCustomerById = 'getclient/';

  //Refund
  public static failedrefund = 'failedrefund';
  public static refundstatus = 'refundstatus';
  public static completerefund = 'completerefund';
  public static getFailedPickup = 'getFailedPickup';

  // get card
  public static getCustomerCards = 'getcustomercard/';

  //Banners

  public static getBanners = 'getbanner';
  public static AddBaner = 'addbanner';
  public static deleteBanner = 'deletebanner/';
  public static getBannerById = 'bannerbyid/';
  public static editBanner = 'editbanner/';

  //Guidelines
  public static addGuideline = 'addguideline';
  public static getGuideline = 'getguideline';
  public static editGuideline = 'updateguideline';
  public static getFaq = 'getfaq';
  public static getFaqById = 'getfaqbyid/';
  public static deletwFaq = 'deletefaq/';
  public static updateFaq = 'updatefaq';

  public static updatedLog = 'updatelog';

  //Push Notifications
  public static sendNotification = 'notification';
  public static getNotificationHistory = 'getnotification';

  //Promotions
  public static createPromo = 'addpromo';
  public static getPromo = 'getpromo';
  public static deletePromo = 'deletepromo';
  public static editPromo = 'editpromo/';

  //pricing
  public static pricing = 'getvehiclelist';
  public static editSingleFieldPrice = 'editpricing';
  public static editMultipleFieldPrice = 'editmultipricing';

  //  Reviews

  public static getreview = 'getreview';
  public static nonRegisteredReview = 'nonregisteredreview';
  public static deleteRegisteredReviews = 'deletereview/';
  public static dpAverageRating = 'dpreview/';

  public static getVehicleList = 'getvehiclelist';

  //Dp wallet

  public static getdpwallet = 'getdpwallet';
  public static dpBankInfo = 'dpbankinfo/';
  public static walletHistory = 'dpwallethistory/';

  public static walletTransactionHistory = 'payoutorder/';

  public static matchPassword = 'matchpassword';
  public static emailSendOtp = 'emailotp';
  public static emailresendOtp = 'emailresendotp';

  public static addBonus = 'addbonus/';

  public static cancelpayout = 'cancelpayout';
  public static sendPayout = 'sendPayout';

  //PayOut

  public static getpayoutappeal = 'getpayoutappeal';
  public static getdpAppeal = 'getdpappeal/';
  public static getAppealbyId = 'payoutmessage/';
  public static sendpayoutMsg = 'sendpayoutmessage';
  public static markcompleteappeal = 'markcompleteappeal/';

  // imageUpload

  public static uploadImg = 'upload';

  //support
  public static getSupport = 'supportuser';
  public static markAsRead = 'markasread';
  public static completeSupportTicket = 'completeticket';

  //corporate Account
  public static uploadExcel = 'uploadexcel';
  public static getCorporateOrder = 'getcorporateorder';
  public static getCorporateOrderById = 'corporate/orderbyid';
  public static approveCorporateOrder = 'corporate/approve';
  public static corporateMultiApprove = 'corporate/multiapprove';
  public static corporateDisApprove = 'corporate/disapprove';

  //dp Calender
  public static getDpCalender = 'dpCalender';
}
