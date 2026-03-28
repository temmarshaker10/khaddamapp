
import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, 
  Search, 
  MapPin, 
  Calendar, 
  ArrowLeft,
  ArrowRight,
  Send,
  MoreVertical,
  Star,
  Zap,
  User,
  Moon,
  Sun,
  Tag,
  Gift,
  Ticket,
  Pencil,
  CheckCircle2,
  Clock,
  Construction,
  Phone,
  Mail,
  Lock,
  Camera,
  Copy,
  Info,
  Share2,
  Users,
  Trophy,
  Coins,
  Plus,
  Trash2,
  Briefcase,
  Home,
  Wrench,
  UserCircle2,
  CreditCard,
  Building,
  Image as ImageIcon,
  LocateFixed,
  PaintBucket,
  BarChart3,
  LayoutDashboard,
  GalleryHorizontal,
  Banknote,
  XCircle,
  TrendingUp,
  Navigation,
  MessageSquare,
  FastForward,
  Filter,
  Minus,
  Globe,
  Edit3,
  Save,
  Wallet,
  Smartphone,
  Receipt,
  Check,
  AlertTriangle,
  ShieldCheck,
  Mic
} from 'lucide-react';
import { AppScreen, Service, Order, Message, Review } from './types';
import { SERVICES, getIcon, PRIMARY_ORANGE } from './constants';
import { getChatResponse } from './services/geminiService';
import { auth, db, storage, googleProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, onAuthStateChanged, signOut, sendPasswordResetEmail, doc, getDoc, setDoc, serverTimestamp, collection, query, where, onSnapshot, getDocs, updateDoc, deleteDoc, ref, uploadBytes, getDownloadURL } from './firebase';

// --- Translation Data ---
const TRANSLATIONS: any = {
  ar: {
    appTitle: 'خدام',
    welcome: 'أهلاً بك',
    searchPlaceholder: 'ابحث عن سباك، كهربائي...',
    home: 'الرئيسية',
    bookings: 'طلباتي',
    offers: 'العروض',
    profile: 'حسابي',
    dashboard: 'لوحة التحكم',
    stats: 'الأرباح',
    portfolio: 'معرضي',
    language: 'اللغة',
    changePassword: 'تغيير كلمة المرور',
    currentPassword: 'كلمة المرور الحالية',
    newPassword: 'كلمة المرور الجديدة',
    confirmPassword: 'تأكيد كلمة المرور',
    saveChanges: 'حفظ التغييرات',
    priceList: 'قائمة أسعاري',
    addService: 'إضافة خدمة',
    serviceName: 'اسم الخدمة',
    servicePrice: 'السعر (دج)',
    add: 'إضافة',
    cancel: 'إلغاء',
    logout: 'تسجيل الخروج',
    editProfile: 'تعديل الملف الشخصي',
    myAddresses: 'عناويني المحفوظة',
    coupons: 'كوبونات الخصم',
    inviteFriend: 'دعوة صديق',
    workerMode: 'أنا حرفي',
    customerMode: 'أنا زبون',
    login: 'تسجيل الدخول',
    continue: 'استمرار',
    register: 'سجل الآن',
    noAccount: 'ليس لديك حساب؟',
    activeBookings: 'الحجوزات النشطة',
    totalEarnings: 'إجمالي الأرباح',
    completedJobs: 'طلبات منجزة',
    pending: 'قيد الانتظار',
    accept: 'قبول',
    reject: 'رفض',
    bookNow: 'احجز الآن',
    call: 'اتصال',
    selectLang: 'اختر اللغة',
    skip: 'تخطي',
    paymentTitle: 'الدفع',
    paymentMethod: 'اختر طريقة الدفع',
    wallet: 'رصيد المحفظة',
    edahabia: 'البطاقة الذهبية',
    cib: 'البطاقة البنكية',
    baridimob: 'بريدي موب',
    ripLabel: 'رقم الحساب (RIP)',
    uploadReceipt: 'رفع وصل الدفع',
    confirmPayment: 'تأكيد ودفع',
    processing: 'جاري المعالجة...',
    insufficientBalance: 'رصيد غير كافٍ',
    ratings: 'التقييمات',
    reviews: 'المراجعات',
    addReview: 'إضافة مراجعة',
    submitReview: 'إرسال التقييم',
    writeReview: 'اكتب مراجعتك هنا...',
    noReviews: 'لا توجد مراجعات بعد',
    greeting: 'أهلاً بك، ماذا تريد أن نصلح اليوم؟',
    services: {
      '1': 'بناء الجدران',
      '2': 'السباكة',
      '3': 'الدهان',
      '4': 'الكهرباء'
    },
    tags: ['سباك', 'كهربائي', 'دهان', 'بناء'],
    arrivalTime: 'وقت الوصول',
    inspectionFee: 'سعر الكشف',
    minutes: 'دقيقة',
    currency: 'دج',
    previousWork: 'الأعمال السابقة',
    showAll: 'عرض الكل',
    hide: 'إخفاء',
    priceListTitle: 'قائمة الأسعار',
    noResults: 'لا توجد نتائج مطابقة',
    noResultsDesc: 'جرب البحث بكلمات أبسط أو اختر واحدة من الفئات المتاحة في الصفحة الرئيسية',
    backToCategories: 'العودة للفئات',
    searchResults: 'نتائج البحث عن',
    workersFound: 'حرفي متاح',
    jobsCompleted: 'طلب مكتمل',
    messaging: 'مراسلة',
    supportTeam: 'فريق دعم خدام',
    regardingOrder: 'بخصوص طلب',
    typing: 'جاري الرد...',
    writeMessage: 'اكتب رسالتك هنا...',
    active: 'نشطة',
    history: 'سابقة',
    noOrders: 'لا توجد طلبات',
    statusActive: 'جاري العمل',
    statusPending: 'قيد الانتظار',
    statusDone: 'مكتمل',
    statusCancelled: 'ملغي',
    exclusiveOffers: 'تخفيضات وعروض حصرية لك',
    discount: 'خصم',
    limitedOffer: 'عرض محدود',
    paintingServices: 'خدمات الصباغة والدهان',
    paintingDesc: 'جدد ديكور منزلك بألوان عصرية',
    electricalMaintenance: 'صيانة كهرباء شاملة',
    electricalDesc: 'فحص مجاني عند طلب أي إصلاح',
    workersNear: 'بالقرب منك',
    available: 'متاحين',
    yourLocation: 'موقعك',
    readyToWork: 'أنت متصل الآن وجاهز للعمل',
    workers: 'عمال',
    serviceDetails: 'تفاصيل الخدمة',
    with: 'مع',
    specialist: 'حرفي مختص',
    dateTime: 'الموعد والوقت',
    workAddress: 'عنوان العمل',
    estimatedPrice: 'سعر الخدمة (تقديري)',
    total: 'الإجمالي',
    totalAmount: 'إجمالي المبلغ',
    firstName: 'الاسم',
    lastName: 'اللقب',
    phone: 'رقم الهاتف',
    email: 'البريد الإلكتروني',
    password: 'كلمة السر',
    personalPhoto: 'صورة شخصية',
    idPhoto: 'صورة الهوية',
    businessName: 'اسم النشاط التجاري',
    workPhoto: 'صورة العمل',
    fullAddress: 'العنوان الكامل',
    gpsLocation: 'تحديد موقعك (GPS)',
    linked: 'تم الربط',
    fullName: 'الاسم الكامل',
    ccpDetails: 'تفاصيل الحساب البريدي (CCP)',
    accountName: 'الاسم واللقب المسجل في الحساب',
    accountPlaceholder: 'الاسم واللقب للحساب',
    professionalBio: 'نبذة مهنية',
    bioPlaceholder: 'تحدث قليلاً عن خبرتك...',
    workerBio: 'فني كهرباء بخبرة تزيد عن 10 سنوات في التركيبات المنزلية والصناعية.',
    key: 'المفتاح',
    homeLabel: 'المنزل',
    workLabel: 'العمل',
    homeAddress: 'حي 1200 مسكن، الشراقة، الجزائر',
    workAddressVal: 'بلدية الأبيار، ساحة كينيدي',
    firstBuildingDiscount: 'خصم على أول خدمة بناء',
    electricalDiscount: 'خصم خاص بخدمات الكهرباء',
    noActiveBookings: 'لا توجد مواعيد نشطة حالياً',
    completeService: 'إتمام الخدمة واستلام الدفع',
    withdrawableBalance: 'الرصيد القابل للسحب',
    withdrawEarnings: 'سحب الأرباح (CCP)',
    transactionHistory: 'تاريخ العمليات',
    workerName: 'حميد بن جيلالي',
    workerTitle: 'كهربائي معتمد',
    customerName: 'محمد إسلام',
    customerTitle: 'زبون وفي لمنصة خدام',
    orderSuccess: 'تم الحجز بنجاح!',
    orderSuccessDesc: 'لقد تم إرسال طلبك للحرفي، ستصلك رسالة تأكيد فور قبول الطلب.',
    trackOrder: 'تتبع طلبي',
    backToHome: 'العودة للرئيسية',
    receiptUploaded: 'تم رفع الوصل',
    ccpNumber: 'رقم CCP',
    noNewOrders: 'لا توجد طلبات جديدة حالياً',
    addImage: 'إضافة صورة',
    supportWelcome: 'مرحباً بك في دعم خدام، كيف يمكننا مساعدتك اليوم؟',
    supportOrderWelcome: 'مرحباً بك في دعم خدام، كيف يمكننا مساعدتك بخصوص طلب',
    supportOrderReply: 'شكراً لتواصلك معنا بخصوص هذا الطلب. سيقوم أحد ممثلي الدعم بالرد عليك قريباً.',
    supportGeneralReply: 'شكراً لتواصلك مع دعم خدام. كيف يمكننا مساعدتك أكثر؟',
    onboarding1Title: 'أفضل الحرفيين لمنزلك',
    onboarding1Desc: 'اكتشف أمهر الكهربائيين والسباكين بضغطة واحدة.',
    onboarding2Title: 'سرعة واحترافية',
    onboarding2Desc: 'فنيون مدربون على أعلى مستوى لضمان راحتك.',
    onboarding3Title: 'فرص عمل حقيقية',
    onboarding3Desc: 'كن جزءاً من فريق خدام وارفع دخلك الشهري الآن.',
    settings: 'الإعدادات',
    problemDescription: 'وصف المشكلة أو الطلب',
    uploadPhotos: 'رفع صور (اختياري)',
    quantityArea: 'الكمية / المساحة',
    sqm: 'متر مربع (m²)',
    pointsCount: 'عدد النقاط',
    quantity: 'الكمية',
    appPreferences: 'تفضيلات التطبيق',
    dataSettings: 'إعدادات البيانات',
    gpsToggle: 'تفعيل الموقع الجغرافي (GPS)',
    notificationsToggle: 'إشعارات التطبيق',
    general: 'عام',
    privacyPolicy: 'سياسة الخصوصية',
    deleteAccount: 'حذف الحساب',
    currentBalance: 'الرصيد الحالي',
    rechargeAmount: 'المبلغ المراد شحنه',
    confirmRecharge: 'تأكيد عملية الشحن',
    rechargeSuccess: 'تم إضافة الرصيد بنجاح!',
    subscriptionMessage: 'لتفعيل حسابك والبدء في تلقي الطلبات، يرجى تسديد رسوم الاشتراك الشهري بقيمة 500 دج.',
    payAndActivate: 'دفع وتفعيل الحساب',
    monthlySubscription: 'اشتراك شهري',
    cardName: 'الاسم على البطاقة',
    cardNumber: 'رقم البطاقة (16 رقم)',
    expiryDate: 'تاريخ الانتهاء (MM/YY)',
    cvv: 'رمز الحماية (CVV)',
    ripNumber: 'رقم الحساب (RIP)',
    copyRip: 'نسخ رقم الحساب',
    confirmAndComplete: 'تأكيد وإتمام العملية',
    paymentDetails: 'بيانات الدفع',
    ripCopied: 'تم نسخ رقم الحساب بنجاح!',
    contactSupport: 'تواصل مع الدعم',
    addressHidden: 'التفاصيل تظهر بعد القبول',
    commissionWallet: 'رصيد عمولة المنصة',
    verifiedWorker: 'حرفي موثق',
    availableNow: 'متاح للعمل الآن',
    busyNow: 'غير متاح / مشغول',
    sosMode: 'طلب طوارئ مستعجل (SOS)',
    loyaltyPoints: 'نقاط الولاء',
    loyaltyDesc: 'اكسب 10 نقاط مع كل خدمة ناجحة. (1000 نقطة = 1000 دج)',
    warrantyBadge: 'مشمول بضمان 7 أيام من المنصة',
    forgotPassword: 'نسيت كلمة المرور؟',
    resetPassword: 'استعادة كلمة المرور',
    sendResetLink: 'إرسال رابط الاستعادة',
    resetSuccess: 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني',
    resetError: 'حدث خطأ، تأكد من البريد الإلكتروني',
    security: 'الأمان',
  },
  en: {
    appTitle: 'Khadam',
    welcome: 'Welcome',
    searchPlaceholder: 'Search for plumber, electrician...',
    home: 'Home',
    bookings: 'My Orders',
    offers: 'Offers',
    profile: 'Profile',
    dashboard: 'Dashboard',
    stats: 'Earnings',
    portfolio: 'Portfolio',
    language: 'Language',
    changePassword: 'Change Password',
    currentPassword: 'Current Password',
    newPassword: 'New Password',
    confirmPassword: 'Confirm Password',
    saveChanges: 'Save Changes',
    priceList: 'My Price List',
    addService: 'Add Service',
    serviceName: 'Service Name',
    servicePrice: 'Price (DZD)',
    add: 'Add',
    cancel: 'Cancel',
    logout: 'Logout',
    editProfile: 'Edit Profile',
    myAddresses: 'Saved Addresses',
    coupons: 'Discount Coupons',
    inviteFriend: 'Invite a Friend',
    workerMode: 'I am a Worker',
    customerMode: 'I am a Customer',
    login: 'Login',
    continue: 'Continue',
    register: 'Register Now',
    noAccount: 'Don\'t have an account?',
    activeBookings: 'Active Bookings',
    totalEarnings: 'Total Earnings',
    completedJobs: 'Completed Jobs',
    pending: 'Pending',
    accept: 'Accept',
    reject: 'Reject',
    bookNow: 'Book Now',
    call: 'Call',
    selectLang: 'Select Language',
    skip: 'Skip',
    paymentTitle: 'Payment',
    paymentMethod: 'Select Payment Method',
    wallet: 'Wallet Balance',
    edahabia: 'Edahabia Card',
    cib: 'CIB Card',
    baridimob: 'BaridiMob',
    ripLabel: 'Account Number (RIP)',
    uploadReceipt: 'Upload Receipt',
    confirmPayment: 'Confirm & Pay',
    processing: 'Processing...',
    insufficientBalance: 'Insufficient Balance',
    ratings: 'Ratings',
    reviews: 'Reviews',
    addReview: 'Add Review',
    submitReview: 'Submit Review',
    writeReview: 'Write your review here...',
    noReviews: 'No reviews yet',
    greeting: 'Welcome, what do you want to fix today?',
    services: {
      '1': 'Wall Construction',
      '2': 'Plumbing',
      '3': 'Painting',
      '4': 'Electricity'
    },
    tags: ['Plumber', 'Electrician', 'Painter', 'Mason'],
    arrivalTime: 'Arrival Time',
    inspectionFee: 'Inspection Fee',
    minutes: 'min',
    currency: 'DZD',
    previousWork: 'Previous Work',
    showAll: 'Show All',
    hide: 'Hide',
    priceListTitle: 'Price List',
    noResults: 'No matching results',
    noResultsDesc: 'Try searching with simpler words or choose one of the available categories on the home page',
    backToCategories: 'Back to Categories',
    searchResults: 'Search results for',
    workersFound: 'workers available',
    jobsCompleted: 'jobs completed',
    messaging: 'Message',
    supportTeam: 'Khadam Support Team',
    regardingOrder: 'Regarding order',
    typing: 'Typing...',
    writeMessage: 'Write your message here...',
    active: 'Active',
    history: 'History',
    noOrders: 'No orders found',
    statusActive: 'In Progress',
    statusPending: 'Pending',
    statusDone: 'Completed',
    statusCancelled: 'Cancelled',
    exclusiveOffers: 'Exclusive discounts and offers for you',
    discount: 'Discount',
    limitedOffer: 'Limited Offer',
    paintingServices: 'Painting Services',
    paintingDesc: 'Renew your home decor with modern colors',
    electricalMaintenance: 'Full Electrical Maintenance',
    electricalDesc: 'Free inspection with any repair request',
    workersNear: 'near you',
    available: 'available',
    yourLocation: 'Your Location',
    readyToWork: 'You are online and ready to work',
    workers: 'Workers',
    serviceDetails: 'Service Details',
    with: 'with',
    specialist: 'specialist',
    dateTime: 'Date & Time',
    workAddress: 'Work Address',
    estimatedPrice: 'Service Price (Estimated)',
    total: 'Total',
    totalAmount: 'Total Amount',
    firstName: 'First Name',
    lastName: 'Last Name',
    phone: 'Phone Number',
    email: 'Email',
    password: 'Password',
    personalPhoto: 'Personal Photo',
    idPhoto: 'ID Photo',
    businessName: 'Business Name',
    workPhoto: 'Work Photo',
    fullAddress: 'Full Address',
    gpsLocation: 'Determine Location (GPS)',
    linked: 'Linked',
    fullName: 'Full Name',
    ccpDetails: 'Postal Account Details (CCP)',
    accountName: 'Name and Surname on Account',
    accountPlaceholder: 'Account Name and Surname',
    professionalBio: 'Professional Bio',
    bioPlaceholder: 'Tell us a bit about your experience...',
    workerBio: 'Electrician with over 10 years of experience in domestic and industrial installations.',
    key: 'Key',
    homeLabel: 'Home',
    workLabel: 'Work',
    homeAddress: '1200 Housing District, Cheraga, Algiers',
    workAddressVal: 'El Biar Municipality, Kennedy Square',
    firstBuildingDiscount: 'Discount on first building service',
    electricalDiscount: 'Special discount for electrical services',
    noActiveBookings: 'No active bookings currently',
    completeService: 'Complete service and receive payment',
    withdrawableBalance: 'Withdrawable Balance',
    withdrawEarnings: 'Withdraw Earnings (CCP)',
    transactionHistory: 'Transaction History',
    workerName: 'Hamid Ben Djilali',
    workerTitle: 'Certified Electrician',
    customerName: 'Mohamed Islam',
    customerTitle: 'Loyal customer of Khadam platform',
    orderSuccess: 'Booking Successful!',
    orderSuccessDesc: 'Your request has been sent to the artisan, you will receive a confirmation message as soon as the request is accepted.',
    trackOrder: 'Track My Order',
    backToHome: 'Back to Home',
    receiptUploaded: 'Receipt Uploaded',
    ccpNumber: 'CCP Number',
    noNewOrders: 'No new orders currently',
    addImage: 'Add Image',
    supportWelcome: 'Welcome to Khadam support, how can we help you today?',
    supportOrderWelcome: 'Welcome to Khadam support, how can we help you regarding order',
    supportOrderReply: 'Thank you for contacting us regarding this order. A support representative will get back to you soon.',
    supportGeneralReply: 'Thank you for contacting Khadam support. How else can we help you?',
    onboarding1Title: 'The best artisans for your home',
    onboarding1Desc: 'Discover the most skilled electricians and plumbers with one click.',
    onboarding2Title: 'Speed and Professionalism',
    onboarding2Desc: 'Technicians trained at the highest level to ensure your comfort.',
    onboarding3Title: 'Real Job Opportunities',
    onboarding3Desc: 'Be part of the Khadam team and increase your monthly income now.',
    settings: 'Settings',
    problemDescription: 'Problem description or request',
    uploadPhotos: 'Upload photos (optional)',
    quantityArea: 'Quantity / Area',
    sqm: 'Square Meters (m²)',
    pointsCount: 'Number of Points',
    quantity: 'Quantity',
    appPreferences: 'App Preferences',
    dataSettings: 'Data Settings',
    gpsToggle: 'Enable GPS Location',
    notificationsToggle: 'App Notifications',
    general: 'General',
    privacyPolicy: 'Privacy Policy',
    deleteAccount: 'Delete Account',
    currentBalance: 'Current Balance',
    rechargeAmount: 'Recharge Amount',
    confirmRecharge: 'Confirm Recharge',
    rechargeSuccess: 'Balance added successfully!',
    subscriptionMessage: 'To activate your account and start receiving orders, please pay the monthly subscription fee of 500 DZD.',
    payAndActivate: 'Pay and Activate Account',
    monthlySubscription: 'Monthly Subscription',
    cardName: 'Name on Card',
    cardNumber: 'Card Number (16 digits)',
    expiryDate: 'Expiry Date (MM/YY)',
    cvv: 'CVV Code',
    ripNumber: 'RIP Number',
    copyRip: 'Copy RIP',
    confirmAndComplete: 'Confirm and Complete',
    paymentDetails: 'Payment Details',
    ripCopied: 'RIP copied successfully!',
    contactSupport: 'Contact Support',
    addressHidden: 'Details appear after acceptance',
    commissionWallet: 'Platform Commission Balance',
    verifiedWorker: 'Verified Worker',
    availableNow: 'Available for work now',
    busyNow: 'Unavailable / Busy',
    sosMode: 'Emergency SOS Request',
    loyaltyPoints: 'Loyalty Points',
    loyaltyDesc: 'Earn 10 points with every successful service. (1000 points = 1000 DZD)',
    warrantyBadge: 'Includes 7-day platform warranty',
    forgotPassword: 'Forgot Password?',
    resetPassword: 'Reset Password',
    sendResetLink: 'Send Reset Link',
    resetSuccess: 'Password reset link sent to your email',
    resetError: 'An error occurred, check your email',
    security: 'Security',
  },
  fr: {
    appTitle: 'Khadam',
    welcome: 'Bienvenue',
    searchPlaceholder: 'Chercher un plombier, électricien...',
    home: 'Accueil',
    bookings: 'Mes Commandes',
    offers: 'Offres',
    profile: 'Profil',
    dashboard: 'Tableau de bord',
    stats: 'Gains',
    portfolio: 'Portfolio',
    language: 'Langue',
    changePassword: 'Changer le mot de passe',
    currentPassword: 'Mot de passe actuel',
    newPassword: 'Nouveau mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    saveChanges: 'Sauvegarder',
    priceList: 'Liste des prix',
    addService: 'Ajouter un service',
    serviceName: 'Nom du service',
    servicePrice: 'Prix (DZD)',
    add: 'Ajouter',
    cancel: 'Annuler',
    logout: 'Déconnexion',
    editProfile: 'Modifier le profil',
    myAddresses: 'Adresses enregistrées',
    coupons: 'Coupons',
    inviteFriend: 'Inviter un ami',
    workerMode: 'Je suis artisan',
    customerMode: 'Je suis client',
    login: 'Connexion',
    continue: 'Continuer',
    register: 'S\'inscrire',
    noAccount: 'Pas de compte ?',
    activeBookings: 'Réservations actives',
    totalEarnings: 'Gains totaux',
    completedJobs: 'Tâches terminées',
    pending: 'En attente',
    accept: 'Accepter',
    reject: 'Refuser',
    bookNow: 'Réserver',
    call: 'Appeler',
    selectLang: 'Choisir la langue',
    skip: 'Passer',
    paymentTitle: 'Paiement',
    paymentMethod: 'Choisir le mode de paiement',
    wallet: 'Solde du portefeuille',
    edahabia: 'Carte Edahabia',
    cib: 'Carte CIB',
    baridimob: 'BaridiMob',
    ripLabel: 'Numéro de compte (RIP)',
    uploadReceipt: 'Télécharger le reçu',
    confirmPayment: 'Confirmer et payer',
    processing: 'Traitement...',
    insufficientBalance: 'Solde insuffisant',
    ratings: 'Évaluations',
    reviews: 'Avis',
    addReview: 'Ajouter un avis',
    submitReview: 'Envoyer l\'avis',
    writeReview: 'Écrivez votre avis ici...',
    noReviews: 'Pas encore d\'avis',
    greeting: 'Bienvenue, que voulez-vous réparer aujourd\'hui ?',
    services: {
      '1': 'Construction de murs',
      '2': 'Plomberie',
      '3': 'Peinture',
      '4': 'Électricité'
    },
    tags: ['Plombier', 'Électricien', 'Peintre', 'Maçon'],
    arrivalTime: 'Temps d\'arrivée',
    inspectionFee: 'Frais d\'inspection',
    minutes: 'min',
    currency: 'DZD',
    previousWork: 'Travaux précédents',
    showAll: 'Voir tout',
    hide: 'Masquer',
    priceListTitle: 'Liste des prix',
    noResults: 'Aucun résultat correspondant',
    noResultsDesc: 'Essayez de rechercher avec des mots plus simples ou choisissez l\'une des catégories disponibles sur la page d\'accueil',
    backToCategories: 'Retour aux catégories',
    searchResults: 'Résultats de recherche pour',
    workersFound: 'artisans disponibles',
    jobsCompleted: 'tâches terminées',
    messaging: 'Message',
    supportTeam: 'Équipe de support Khadam',
    regardingOrder: 'Concernant la commande',
    typing: 'En train d\'écrire...',
    writeMessage: 'Écrivez votre message ici...',
    active: 'Actives',
    history: 'Passées',
    noOrders: 'Aucune commande trouvée',
    statusActive: 'En cours',
    statusPending: 'En attente',
    statusDone: 'Terminé',
    statusCancelled: 'Annulé',
    exclusiveOffers: 'Remises et offres exclusives pour vous',
    discount: 'Remise',
    limitedOffer: 'Offre limitée',
    paintingServices: 'Services de Peinture',
    paintingDesc: 'Renouvelez votre décoration avec des couleurs modernes',
    electricalMaintenance: 'Maintenance Électrique Complète',
    electricalDesc: 'Inspection gratuite pour toute demande de réparation',
    workersNear: 'près de chez vous',
    available: 'disponibles',
    yourLocation: 'Votre Position',
    readyToWork: 'Vous êtes en ligne et prêt à travailler',
    workers: 'Artisans',
    serviceDetails: 'Détails du Service',
    with: 'avec',
    specialist: 'spécialiste',
    dateTime: 'Date et Heure',
    workAddress: 'Adresse du travail',
    estimatedPrice: 'Prix du service (estimé)',
    total: 'Total',
    totalAmount: 'Montant Total',
    firstName: 'Prénom',
    lastName: 'Nom',
    phone: 'Numéro de téléphone',
    email: 'E-mail',
    password: 'Mot de passe',
    personalPhoto: 'Photo personnelle',
    idPhoto: 'Photo d\'identité',
    businessName: 'Nom de l\'entreprise',
    workPhoto: 'Photo du travail',
    fullAddress: 'Adresse complète',
    gpsLocation: 'Déterminer la position (GPS)',
    linked: 'Lié',
    fullName: 'Nom Complet',
    ccpDetails: 'Détails du Compte Postal (CCP)',
    accountName: 'Nom et Prénom sur le Compte',
    accountPlaceholder: 'Nom et Prénom du Compte',
    professionalBio: 'Bio Professionnelle',
    bioPlaceholder: 'Parlez-nous un peu de votre expérience...',
    workerBio: 'Électricien avec plus de 10 ans d\'expérience dans les installations domestiques et industrielles.',
    key: 'Clé',
    homeLabel: 'Maison',
    workLabel: 'Travail',
    homeAddress: 'Cité 1200 logements, Chéraga, Alger',
    workAddressVal: 'Commune d\'El Biar, Place Kennedy',
    firstBuildingDiscount: 'Remise sur le premier service de construction',
    electricalDiscount: 'Remise spéciale pour les services électriques',
    noActiveBookings: 'Aucune réservation active pour le moment',
    completeService: 'Terminer le service et recevoir le paiement',
    withdrawableBalance: 'Solde Retirable',
    withdrawEarnings: 'Retirer les gains (CCP)',
    transactionHistory: 'Historique des transactions',
    workerName: 'Hamid Ben Djilali',
    workerTitle: 'Électricien Certifié',
    customerName: 'Mohamed Islam',
    customerTitle: 'Client fidèle de la plateforme Khadam',
    orderSuccess: 'Réservation Réussie !',
    orderSuccessDesc: 'Votre demande a été envoyée à l\'artisan, vous recevrez un message de confirmation dès que la demande sera acceptée.',
    trackOrder: 'Suivre ma commande',
    backToHome: 'Retour à l\'accueil',
    receiptUploaded: 'Reçu téléchargé',
    ccpNumber: 'Numéro CCP',
    noNewOrders: 'Aucune nouvelle commande pour le moment',
    addImage: 'Ajouter une image',
    supportWelcome: 'Bienvenue sur le support Khadam, comment pouvons-nous vous aider aujourd\'hui ?',
    supportOrderWelcome: 'Bienvenue sur le support Khadam, comment pouvons-nous vous aider concernant la commande',
    supportOrderReply: 'Merci de nous avoir contactés concernant cette commande. Un représentant du support vous répondra bientôt.',
    supportGeneralReply: 'Merci d\'avoir contacté le support Khadam. Comment pouvons-nous vous aider d\'autre ?',
    onboarding1Title: 'Les meilleurs artisans pour votre maison',
    onboarding1Desc: 'Découvrez les électriciens et plombiers les plus qualifiés en un clic.',
    onboarding2Title: 'Rapidité et Professionnalisme',
    onboarding2Desc: 'Des techniciens formés au plus haut niveau pour assurer votre confort.',
    onboarding3Title: 'De réelles opportunités d\'emploi',
    onboarding3Desc: 'Faites partie de l\'équipe Khadam et augmentez vos revenus mensuels dès maintenant.',
    settings: 'Paramètres',
    problemDescription: 'Description du problème ou demande',
    uploadPhotos: 'Télécharger des photos (optionnel)',
    quantityArea: 'Quantité / Surface',
    sqm: 'Mètres carrés (m²)',
    pointsCount: 'Nombre de points',
    quantity: 'Quantité',
    appPreferences: 'Préférences de l\'application',
    dataSettings: 'Paramètres de données',
    gpsToggle: 'Activer la localisation GPS',
    notificationsToggle: 'Notifications de l\'application',
    general: 'Général',
    privacyPolicy: 'Politique de confidentialité',
    deleteAccount: 'Supprimer le compte',
    currentBalance: 'Solde actuel',
    rechargeAmount: 'Montant à recharger',
    confirmRecharge: 'Confirmer la recharge',
    rechargeSuccess: 'Solde ajouté avec succès !',
    subscriptionMessage: 'Pour activer votre compte et commencer à recevoir des commandes, veuillez payer les frais d\'abonnement mensuel de 500 DZD.',
    payAndActivate: 'Payer et activer le compte',
    monthlySubscription: 'Abonnement mensuel',
    cardName: 'Nom sur la carte',
    cardNumber: 'Numéro de carte (16 chiffres)',
    expiryDate: 'Date d\'expiration (MM/YY)',
    cvv: 'Code CVV',
    ripNumber: 'Numéro RIP',
    copyRip: 'Copier le RIP',
    confirmAndComplete: 'Confirmer et terminer',
    paymentDetails: 'Détails du paiement',
    ripCopied: 'RIP copié avec succès !',
    contactSupport: 'Contacter le support',
    addressHidden: 'Détails après acceptation',
    commissionWallet: 'Solde commission plateforme',
    verifiedWorker: 'Artisan vérifié',
    availableNow: 'Disponible maintenant',
    busyNow: 'Indisponible / Occupé',
    sosMode: 'Demande SOS Urgence',
    loyaltyPoints: 'Points de fidélité',
    loyaltyDesc: 'Gagnez 10 points à chaque service réussi. (1000 points = 1000 DZD)',
    warrantyBadge: 'Garantie plateforme de 7 jours incluse',
    forgotPassword: 'Mot de passe oublié ?',
    resetPassword: 'Réinitialiser le mot de passe',
    sendResetLink: 'Envoyer le lien de réinitialisation',
    resetSuccess: 'Lien de réinitialisation envoyé à votre e-mail',
    resetError: 'Une erreur est survenue, vérifiez votre e-mail',
    security: 'Sécurité',
  }
};

// --- Mock Data for Workers on Map ---
const MOCK_WORKERS = [
  { id: 'w1', name: 'أحمد كمال', service: '2', lat: 20, lng: 30, rating: 4.8, jobs: 152, bio: 'خبير في إصلاح جميع أنواع التسريبات والتركيبات الصحية.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed' },
  { id: 'w2', name: 'ياسين براهيمي', service: '3', lat: 60, lng: 40, rating: 4.9, jobs: 94, bio: 'متخصص في الدهانات الديكورية والأسقف المعلقة.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Yassine' },
  { id: 'w3', name: 'عمر فوزي', service: '4', lat: 40, lng: 70, rating: 4.7, jobs: 210, bio: 'فني كهرباء معتمد للمنازل والشركات، دقة وسرعة.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Omar' },
  { id: 'w4', name: 'سعيد العمال', service: '1', lat: 75, lng: 25, rating: 4.6, jobs: 118, bio: 'بناء احترافي وترميم للجدران والأساسات.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Said' },
  { id: 'w5', name: 'كمال السباك', service: '2', lat: 30, lng: 55, rating: 4.5, jobs: 67, bio: 'خدمة سريعة وبأسعار تنافسية في مجال السباكة.', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kamal' },
];

// --- Shared Components ---

const InputField = ({ icon: Icon, type = "text", placeholder, isDark, value, defaultValue, onChange, accentColor = "orange-500" }: any) => (
  <div className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all focus-within:border-${accentColor} ${
    isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-gray-100 text-gray-900'
  }`}>
    <Icon size={20} className="text-gray-400" />
    <input 
      type={type} 
      placeholder={placeholder} 
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      className="bg-transparent outline-none flex-1 font-bold placeholder:text-gray-500" 
    />
  </div>
);

const StarRating = ({ rating, setRating, interactive = false, size = 20 }: { rating: number, setRating?: (r: number) => void, interactive?: boolean, size?: number }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => setRating && setRating(star)}
          className={`${interactive ? 'cursor-pointer active:scale-90' : 'cursor-default'} transition-all`}
        >
          <Star
            size={size}
            className={`${star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-slate-700'}`}
          />
        </button>
      ))}
    </div>
  );
};

const WorkerProfileModal = ({ worker, isDark, onClose, onBook, reviews, onAddReview, t, dir }: { worker: any, isDark: boolean, onClose: () => void, onBook: () => void, reviews: Review[], onAddReview: (rating: number, comment: string) => void, t: any, dir: string }) => {
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  if (!worker) return null;

  const workerReviews = reviews.filter(r => r.workerId === worker.id);

  const handleSubmitReview = () => {
    if (!userComment.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onAddReview(userRating, userComment);
      setUserComment('');
      setUserRating(5);
      setIsSubmitting(false);
    }, 1000);
  };

  // Dynamic Price List Data
  const SERVICE_PRICES: Record<string, { name: string, price: string }[]> = {
    '2': [
      { name: 'تصليح تسريب', price: `1500 ${t.currency}` },
      { name: 'تركيب صنبور أو حوض', price: `2500 ${t.currency}` },
      { name: 'تمديد أنابيب', price: `4000 ${t.currency}` }
    ],
    '4': [
      { name: 'فحص شامل للدارة', price: `2000 ${t.currency}` },
      { name: 'تركيب ثريا أو مصابيح', price: `1500 ${t.currency}` },
      { name: 'تصليح انقطاع كهربائي', price: `3000 ${t.currency}` }
    ],
    '1': [
      { name: 'بناء متر مربع', price: `3500 ${t.currency}` },
      { name: 'ترميم جدار متصدع', price: `4500 ${t.currency}` },
      { name: 'تلبيس الجدران بالأسمنت', price: `2500 ${t.currency}` }
    ],
    '3': [
      { name: 'دهان غرفة كاملة', price: `8000 ${t.currency}` },
      { name: 'طلاء الأبواب والنوافذ', price: `2000 ${t.currency}` },
      { name: 'معالجة الرطوبة والتقشير', price: `4500 ${t.currency}` }
    ]
  };

  // Dynamic Portfolio Images
  const SERVICE_PORTFOLIO: Record<string, string[]> = {
    '2': [ // Plumbing
      'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&q=80',
      'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&q=80',
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80'
    ],
    '4': [ // Electricity
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
      'https://images.unsplash.com/photo-1558223108-630d93211d81?w=800&q=80',
      'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?w=800&q=80',
      'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800&q=80'
    ],
    '1': [ // Construction
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?w=800&q=80',
      'https://images.unsplash.com/photo-1590060333053-9e515c9d2180?w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80'
    ],
    '3': [ // Painting
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80',
      'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?w=800&q=80',
      'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=800&q=80'
    ]
  };

  const currentPrices = SERVICE_PRICES[worker.service] || [
    { name: 'خدمة عامة', price: '1,000 دج' },
    { name: 'فحص تقني', price: '1,500 دج' }
  ];

  const currentPortfolio = SERVICE_PORTFOLIO[worker.service] || [
    'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80'
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 backdrop-blur-sm overflow-y-hidden">
      <div className="absolute inset-0" onClick={onClose}></div>
      <div className={`relative w-full max-w-md rounded-t-[40px] shadow-2xl border-t animate-in slide-in-from-bottom-full duration-300 flex flex-col ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-gray-100'}`}>
        {/* Handle bar */}
        <div className="flex justify-center py-4">
          <div className="w-12 h-1.5 bg-gray-300 dark:bg-slate-700 rounded-full"></div>
        </div>

        {/* Scrollable Content Area */}
        <div className="overflow-y-auto max-h-[75vh] px-6 pb-6 custom-scrollbar">
          {/* 1. Basic Info & Bio */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex gap-4">
              <img src={worker.photoURL || worker.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Worker"} className="w-20 h-20 rounded-3xl border-4 border-orange-500/20 shadow-xl object-cover" alt={worker.name} />
              <div>
              <h3 className="text-2xl font-black mb-1 flex items-center gap-2">
                {worker.name}
                <div className="flex items-center gap-1 bg-blue-500/10 text-blue-500 px-2 py-1 rounded-lg text-[10px] font-black">
                  <CheckCircle2 size={12} />
                  {t.verifiedWorker}
                </div>
              </h3>
                <p className="text-orange-500 font-bold">{t.services[worker.service]}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-bold text-sm">{worker.rating} ({worker.jobs} {t.jobsCompleted})</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-400"><XCircle /></button>
          </div>
          
          <p className={`font-bold mb-8 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{worker.bio}</p>
          
          {/* 2. Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
              <div className={`p-4 rounded-3xl flex items-center gap-3 ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}>
                <Clock className="text-orange-500" size={20} />
                <div><p className="text-[10px] text-gray-400 font-bold">{t.arrivalTime}</p><p className="font-black text-sm">~25 {t.minutes}</p></div>
              </div>
              <div className={`p-4 rounded-3xl flex items-center gap-3 ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}>
                <CreditCard className="text-orange-500" size={20} />
                <div><p className="text-[10px] text-gray-400 font-bold">{t.inspectionFee}</p><p className="font-black text-sm">1,500 {t.currency}</p></div>
              </div>
          </div>

          {/* 3. Portfolio (Swipeable / Grid) */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-black flex items-center gap-2">
                <ImageIcon size={18} className="text-orange-500" />
                {t.previousWork}
              </h4>
              <button 
                onClick={() => setShowAllPhotos(!showAllPhotos)}
                className="text-orange-500 font-black text-xs bg-orange-50 dark:bg-orange-900/20 px-3 py-1.5 rounded-full active:scale-90 transition-all"
              >
                {showAllPhotos ? t.hide : t.showAll}
              </button>
            </div>

            {showAllPhotos ? (
              <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-300">
                {currentPortfolio.map((img, idx) => (
                  <div key={idx} className="aspect-square rounded-3xl overflow-hidden border dark:border-slate-800 shadow-sm transition-transform hover:scale-105">
                    <img src={img} className="w-full h-full object-cover" alt="Work" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex overflow-x-auto snap-x hide-scrollbar gap-4 pb-2 transition-all">
                {currentPortfolio.map((img, idx) => (
                  <div key={idx} className="min-w-[75%] h-48 snap-center rounded-3xl overflow-hidden border dark:border-slate-800 shadow-sm transition-transform hover:scale-105">
                    <img src={img} className="w-full h-full object-cover" alt="Work" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4. Dynamic Price List */}
          <div className={`p-6 rounded-[32px] border-2 mb-8 ${isDark ? 'bg-slate-800/30 border-slate-800' : 'bg-gray-50 border-gray-100'}`}>
            <h4 className="font-black mb-4 flex items-center gap-2">
              <Tag size={18} className="text-orange-500" />
              {t.priceListTitle}
            </h4>
            <div className="space-y-3">
              {currentPrices.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-slate-800 last:border-0">
                  <span className="font-bold text-sm">{item.name}</span>
                  <span className="font-black text-orange-500 text-sm">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Add Review Section */}
          <div className={`p-6 rounded-[32px] border-2 mb-8 ${isDark ? 'bg-slate-800/50 border-slate-800' : 'bg-gray-50 border-gray-100'}`}>
            <h4 className="font-black mb-4 flex items-center gap-2">
              <Star size={18} className="text-yellow-400 fill-yellow-400" />
              {t.addReview}
            </h4>
            <div className="mb-4">
              <StarRating rating={userRating} setRating={setUserRating} interactive size={28} />
            </div>
            <textarea
              value={userComment}
              onChange={(e) => setUserComment(e.target.value)}
              placeholder={t.writeReview}
              className={`w-full p-4 rounded-2xl border-2 outline-none font-bold text-sm h-24 resize-none transition-all focus:border-orange-500 ${
                isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-gray-200 text-gray-900'
              }`}
            ></textarea>
            <button
              onClick={handleSubmitReview}
              disabled={isSubmitting || !userComment.trim()}
              className={`w-full mt-4 py-4 rounded-2xl font-black text-white transition-all active:scale-95 flex items-center justify-center gap-2 ${
                isSubmitting || !userComment.trim() ? 'bg-gray-400 cursor-not-allowed' : 'bg-orange-500 shadow-lg shadow-orange-500/20'
              }`}
            >
              {isSubmitting ? <Clock className="animate-spin" size={20} /> : <Send size={20} />}
              {t.submitReview}
            </button>
          </div>

          {/* 6. Reviews List */}
          <div className="mb-4">
            <h4 className="font-black mb-4 flex items-center gap-2">
              <MessageSquare size={18} className="text-orange-500" />
              {t.reviews} ({workerReviews.length})
            </h4>
            <div className="space-y-4">
              {workerReviews.length > 0 ? (
                workerReviews.map(review => (
                  <div key={review.id} className={`p-5 rounded-3xl border ${isDark ? 'bg-slate-800/30 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-black text-sm">{review.customerName}</span>
                      <span className="text-[10px] text-gray-400 font-bold">{review.date}</span>
                    </div>
                    <div className="mb-2">
                      <StarRating rating={review.rating} size={14} />
                    </div>
                    <p className={`text-sm font-bold leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400 font-bold py-4">{t.noReviews}</p>
              )}
            </div>
          </div>
        </div>

        {/* Fixed Bottom Buttons */}
        <div className={`p-6 border-t flex gap-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
          <button onClick={onBook} className="w-full bg-orange-500 text-white py-5 rounded-[24px] font-black text-lg shadow-xl shadow-orange-500/30 transition-all active:scale-95">{t.bookNow}</button>
        </div>
      </div>
    </div>
  );
};

const BottomNav = ({ active, onChange, isDark, role, t }: { active: AppScreen, onChange: (s: AppScreen) => void, isDark: boolean, role: 'CUSTOMER' | 'WORKER' | null, t: any }) => {
  const bgColor = isDark ? 'bg-slate-900/95 border-slate-800 text-white' : 'bg-white/95 border-gray-100 text-gray-900';
  const activeColor = role === 'WORKER' ? 'text-blue-500' : 'text-orange-500';
  
  if (role === 'WORKER') {
    return (
      <div className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto h-24 flex justify-around items-center px-6 pb-4 border-t transition-colors z-40 ${bgColor} backdrop-blur-xl`}>
        <button onClick={() => onChange(AppScreen.WORKER_DASHBOARD)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.WORKER_DASHBOARD ? activeColor : 'text-gray-400'}`}>
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold">{t.dashboard}</span>
        </button>
        <button onClick={() => onChange(AppScreen.WORKER_BOOKINGS)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.WORKER_BOOKINGS ? activeColor : 'text-gray-400'}`}>
          <Calendar size={24} />
          <span className="text-[10px] font-bold">{t.bookings}</span>
        </button>
        <button onClick={() => onChange(AppScreen.WORKER_STATS)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.WORKER_STATS ? activeColor : 'text-gray-400'}`}>
          <BarChart3 size={24} />
          <span className="text-[10px] font-bold">{t.stats}</span>
        </button>
        <button onClick={() => onChange(AppScreen.WORKER_PORTFOLIO)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.WORKER_PORTFOLIO ? activeColor : 'text-gray-400'}`}>
          <GalleryHorizontal size={24} />
          <span className="text-[10px] font-bold">{t.portfolio}</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto h-24 flex justify-around items-center px-6 pb-4 border-t transition-colors z-40 ${bgColor} backdrop-blur-xl`}>
      <button onClick={() => onChange(AppScreen.HOME)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.HOME ? activeColor : 'text-gray-400'}`}>
        <Home size={24} />
        <span className="text-[10px] font-bold">{t.home}</span>
      </button>
      <button onClick={() => onChange(AppScreen.HISTORY)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.HISTORY ? activeColor : 'text-gray-400'}`}>
        <Clock size={24} />
        <span className="text-[10px] font-bold">{t.bookings}</span>
      </button>
      <button onClick={() => onChange(AppScreen.OFFERS)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.OFFERS ? activeColor : 'text-gray-400'}`}>
        <Tag size={24} />
        <span className="text-[10px] font-bold">{t.offers}</span>
      </button>
      <button onClick={() => onChange(AppScreen.PROFILE)} className={`flex flex-col items-center gap-1 transition-all ${active === AppScreen.PROFILE ? activeColor : 'text-gray-400'}`}>
        <User size={24} />
        <span className="text-[10px] font-bold">{t.profile}</span>
      </button>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.ONBOARDING);
  const screenRef = useRef(screen);
  useEffect(() => {
    screenRef.current = screen;
  }, [screen]);
  const [userRole, setUserRole] = useState<'CUSTOMER' | 'WORKER' | null>(null);
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedWorker, setSelectedWorker] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState<'edahabia' | 'cib' | 'baridimob'>('edahabia');
  const [paymentContext, setPaymentContext] = useState<{ type: 'wallet' | 'subscription' | 'booking', amount: number } | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [workerLocation, setWorkerLocation] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // New States for Features
  const [language, setLanguage] = useState<'ar' | 'en' | 'fr'>('ar');
  const [isAvailable, setIsAvailable] = useState(true);
  const [loyaltyPoints, setLoyaltyPoints] = useState(450);
  const [isSOSMode, setIsSOSMode] = useState(false);
  const [showLangModal, setShowLangModal] = useState(false);
  const [portfolioPrices, setPortfolioPrices] = useState([
    { id: 'p1', name: 'فحص شامل', price: 1000 },
    { id: 'p2', name: 'تصليح دارة', price: 2500 }
  ]);
  const [portfolioImages, setPortfolioImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
    'https://images.unsplash.com/photo-1558223108-630d93211d81?w=800&q=80'
  ]);
  const [withdrawals, setWithdrawals] = useState([
    { id: 'w1', amount: 3000, date: '2024-05-20', status: 'Pending' }
  ]);

  const [allOrders, setAllOrders] = useState<Order[]>([
    { id: '101', serviceName: 'بناء الجدران', date: '2024-05-15 14:00', status: 'Done', cost: 4500, customerName: 'محمد إسلام', location: 'حي 1200 مسكن، الشراقة' },
    { id: '102', serviceName: 'السباكة', date: '2024-05-20 10:00', status: 'Active', cost: 1200, customerName: 'سارة أحمد', location: 'بلدية الأبيار' },
  ]);

  const [reviews, setReviews] = useState<Review[]>([
    { id: 'r1', workerId: '1', customerName: 'أحمد علي', rating: 5, comment: 'عمل ممتاز وسريع جداً، أنصح بالتعامل معه.', date: '2024-05-10' },
    { id: 'r2', workerId: '1', customerName: 'سارة محمود', rating: 4, comment: 'حرفي محترف وملتزم بالمواعيد.', date: '2024-05-12' },
    { id: 'r3', workerId: '2', customerName: 'ياسين بن علي', rating: 5, comment: 'أفضل سباك تعاملت معه في الجزائر العاصمة.', date: '2024-05-08' }
  ]);

  const [activeChatOrderId, setActiveChatOrderId] = useState<string | null>(null);
  const [initialChatMessage, setInitialChatMessage] = useState<string>('');
  const [workers, setWorkers] = useState<any[]>(MOCK_WORKERS);

  enum OperationType {
    CREATE = 'create',
    UPDATE = 'update',
    DELETE = 'delete',
    LIST = 'list',
    GET = 'get',
    WRITE = 'write',
  }

  interface FirestoreErrorInfo {
    error: string;
    operationType: OperationType;
    path: string | null;
    authInfo: {
      userId?: string;
      email?: string | null;
      emailVerified?: boolean;
      isAnonymous?: boolean;
      tenantId?: string | null;
      providerInfo: {
        providerId: string;
        displayName: string | null;
        email: string | null;
        photoUrl: string | null;
      }[];
    }
  }

  const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
    const errInfo: FirestoreErrorInfo = {
      error: error instanceof Error ? error.message : String(error),
      authInfo: {
        userId: auth.currentUser?.uid,
        email: auth.currentUser?.email,
        emailVerified: auth.currentUser?.emailVerified,
        isAnonymous: auth.currentUser?.isAnonymous,
        tenantId: auth.currentUser?.tenantId,
        providerInfo: auth.currentUser?.providerData.map(provider => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL
        })) || []
      },
      operationType,
      path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({ ...currentUser, ...userData });
            setUserRole(userData.role);
            setScreen(userData.role === 'WORKER' ? AppScreen.WORKER_DASHBOARD : AppScreen.HOME);
          } else {
            setUser(currentUser);
            // Profile doesn't exist, need to create one
            if (userRole === 'WORKER') {
              setScreen(AppScreen.REGISTER_WORKER);
            } else if (userRole === 'CUSTOMER') {
              setScreen(AppScreen.REGISTER_CUSTOMER);
            } else {
              setScreen(AppScreen.ROLE_SELECTION);
            }
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}`);
        }
      } else {
        setUser(null);
        if (screenRef.current !== AppScreen.ONBOARDING && screenRef.current !== AppScreen.ROLE_SELECTION && screenRef.current !== AppScreen.AUTH) {
          setScreen(AppScreen.ONBOARDING);
        }
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, [userRole]);

  const navigate = (to: AppScreen) => setScreen(to);
  const toggleDark = () => setIsDark(!isDark);
  
  // Translation helper
  const t = TRANSLATIONS[language];
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  const getCurrentLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (p) => { 
          setWorkerLocation(`${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`); 
          setLocationLoading(false); 
        },
        () => { 
          alert('تعذر تحديد الموقع الجغرافي'); 
          setLocationLoading(false); 
        }
      );
    }
  };

  const updateOrderStatus = (id: string, newStatus: 'Active' | 'Cancelled' | 'Done' | 'Pending' | 'AwaitingConfirmation') => {
    setAllOrders(prev => prev.map(order => {
      if (order.id === id) {
        return { ...order, status: newStatus };
      }
      return order;
    }));
  };

  const addNewOrder = (service: Service, date: string, location: string, workerName?: string) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      serviceName: service.name,
      date: date,
      status: 'Pending',
      cost: 2500,
      customerName: 'محمد إسلام',
      location: location
    };
    setAllOrders(prev => [newOrder, ...prev]);
  };

  // --- Modals ---

  const LanguageModal = () => {
    if (!showLangModal) return null;
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div className={`w-full max-w-sm p-6 rounded-3xl shadow-2xl animate-in zoom-in-95 ${isDark ? 'bg-slate-900 text-white' : 'bg-white'}`}>
          <h3 className="text-xl font-black mb-6 text-center">{t.selectLang}</h3>
          <div className="space-y-3">
            {[
              { code: 'ar', label: 'العربية' },
              { code: 'en', label: 'English' },
              { code: 'fr', label: 'Français' }
            ].map(lang => (
              <button 
                key={lang.code}
                onClick={() => { setLanguage(lang.code as any); setShowLangModal(false); }}
                className={`w-full p-4 rounded-2xl font-bold flex justify-between items-center transition-all ${
                  language === lang.code 
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' 
                  : (isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-gray-50 hover:bg-gray-100')
                }`}
              >
                <span>{lang.label}</span>
                {language === lang.code && <CheckCircle2 size={20} />}
              </button>
            ))}
          </div>
          <button onClick={() => setShowLangModal(false)} className="mt-6 w-full p-3 font-black text-gray-400">{t.cancel}</button>
        </div>
      </div>
    );
  };

  const AddPriceModal = ({ onClose }: { onClose: () => void }) => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const handleAdd = () => {
      if (name && price) {
        setPortfolioPrices([...portfolioPrices, { id: Math.random().toString(), name, price: Number(price) }]);
        onClose();
      }
    };

    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" dir={dir}>
        <div className={`w-full max-w-sm p-6 rounded-3xl shadow-2xl ${isDark ? 'bg-slate-900 text-white' : 'bg-white'}`}>
          <h3 className="text-xl font-black mb-4">{t.addService}</h3>
          <div className="space-y-4 mb-6">
            <div>
              <label className="text-xs font-bold opacity-60 mb-1 block">{t.serviceName}</label>
              <input value={name} onChange={e => setName(e.target.value)} className={`w-full p-3 rounded-xl border-2 bg-transparent outline-none font-bold ${isDark ? 'border-slate-700' : 'border-gray-200'}`} />
            </div>
            <div>
              <label className="text-xs font-bold opacity-60 mb-1 block">{t.servicePrice}</label>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)} className={`w-full p-3 rounded-xl border-2 bg-transparent outline-none font-bold ${isDark ? 'border-slate-700' : 'border-gray-200'}`} />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleAdd} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-black">{t.add}</button>
            <button onClick={onClose} className="flex-1 py-3 rounded-xl font-black opacity-60">{t.cancel}</button>
          </div>
        </div>
      </div>
    );
  };

  // --- Screens ---

  const OnboardingScreen = () => {
    const [step, setStep] = useState(0);
    const steps = [
      { title: t.onboarding1Title, desc: t.onboarding1Desc, img: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&q=80' },
      { title: t.onboarding2Title, desc: t.onboarding2Desc, img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80' },
      { title: t.onboarding3Title, desc: t.onboarding3Desc, img: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80' },
    ];
    return (
      <div className={`flex flex-col h-screen relative overflow-hidden transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-gray-900'}`} dir={dir}>
        <button 
          onClick={() => navigate(AppScreen.ROLE_SELECTION)}
          className="absolute top-10 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-black/10 backdrop-blur-md text-slate-800 dark:text-white font-black text-sm transition-all active:scale-90"
        >
          {t.skip} <FastForward size={14} className={dir === 'rtl' ? 'rotate-180' : ''} />
        </button>
        
        <button 
          onClick={() => setShowLangModal(true)}
          className="absolute top-10 right-6 z-50 p-2 rounded-full bg-black/10 backdrop-blur-md text-slate-800 dark:text-white transition-all active:scale-90"
        >
          <Globe size={24} />
        </button>

        <div className="h-3/5 relative">
          <img src={steps[step].img} className="w-full h-full object-cover" alt="Onboarding" />
          <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? 'from-slate-950' : 'from-white'} via-transparent to-transparent`}></div>
        </div>
        <div className="h-2/5 px-10 flex flex-col items-center text-center justify-center -mt-10 relative z-10">
          <div className="flex gap-2 mb-6">
            {steps.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-orange-500' : 'w-2 bg-gray-300'}`}></div>
            ))}
          </div>
          <h2 className="text-3xl font-black mb-4">{steps[step].title}</h2>
          <p className={`font-bold mb-8 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{steps[step].desc}</p>
          <button 
            onClick={() => step < 2 ? setStep(step + 1) : navigate(AppScreen.ROLE_SELECTION)}
            className="w-full bg-orange-500 text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-orange-500/30 active:scale-95 transition-all"
          >
            {step === 2 ? t.bookNow : t.continue}
          </button>
        </div>
      </div>
    );
  };

  const RoleSelectionScreen = () => (
    <div className={`flex flex-col h-screen p-8 transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-gray-900'}`} dir={dir}>
      <div className="mt-16 mb-12 text-center">
        <h2 className="text-4xl font-black mb-4">{t.welcome}</h2>
        <p className={`font-bold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.appTitle}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 flex-1">
        <button onClick={() => { setUserRole('CUSTOMER'); navigate(AppScreen.AUTH); }} className={`p-10 rounded-[40px] border-4 transition-all hover:scale-105 ${
          isDark ? 'bg-slate-900 border-orange-500/30' : 'bg-orange-50/50 border-orange-500/20'
        }`}>
          <UserCircle2 size={64} className="text-orange-500 mx-auto mb-6" />
          <h3 className="text-2xl font-black">{t.customerMode}</h3>
        </button>
        <button onClick={() => { setUserRole('WORKER'); navigate(AppScreen.AUTH); }} className={`p-10 rounded-[40px] border-4 transition-all hover:scale-105 ${
          isDark ? 'bg-slate-900 border-blue-500/30' : 'bg-blue-50/50 border-blue-500/20'
        }`}>
          <Wrench size={64} className="text-blue-500 mx-auto mb-6" />
          <h3 className="text-2xl font-black">{t.workerMode}</h3>
        </button>
      </div>
    </div>
  );

  const ResetPasswordScreen = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleResetPassword = async () => {
      if (!email) {
        setError(t.resetError);
        return;
      }
      setLoading(true);
      setError('');
      setMessage('');
      try {
        await sendPasswordResetEmail(auth, email);
        setMessage(t.resetSuccess);
      } catch (err: any) {
        setError(t.resetError);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className={`flex flex-col h-screen p-8 transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-gray-900'}`} dir={dir}>
        <header className="pt-12 mb-12 flex items-center gap-4">
          <button onClick={() => navigate(user ? AppScreen.SETTINGS : AppScreen.AUTH)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}>
            <ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} />
          </button>
          <h2 className="text-2xl font-black">{t.resetPassword}</h2>
        </header>

        <div className="space-y-6">
          <p className={`font-bold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {language === 'ar' ? 'أدخل بريدك الإلكتروني لتلقي رابط استعادة كلمة المرور' : 'Enter your email to receive a password reset link'}
          </p>
          
          {message && <div className="p-4 bg-green-500/10 text-green-500 rounded-2xl font-bold text-sm">{message}</div>}
          {error && <div className="p-4 bg-red-500/10 text-red-500 rounded-2xl font-bold text-sm">{error}</div>}
          
          <InputField 
            icon={Mail} 
            type="email" 
            placeholder={t.email} 
            isDark={isDark} 
            value={email} 
            onChange={(e: any) => setEmail(e.target.value)} 
          />
          
          <button 
            onClick={handleResetPassword} 
            disabled={loading}
            className={`w-full py-6 rounded-3xl font-black text-xl text-white shadow-xl transition-all active:scale-95 ${
              userRole === 'CUSTOMER' ? 'bg-orange-500 shadow-orange-500/30' : 'bg-blue-600 shadow-blue-600/30'
            } ${loading ? 'opacity-50' : ''}`}
          >
            {loading ? '...' : t.sendResetLink}
          </button>
        </div>
      </div>
    );
  };

  const AuthScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleEmailLogin = async () => {
      setLoading(true);
      setError('');
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const handleGoogleLogin = async () => {
      setLoading(true);
      setError('');
      try {
        await signInWithPopup(auth, googleProvider);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className={`flex flex-col h-screen p-8 transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-gray-900'}`} dir={dir}>
        <div className="mt-20 mb-12">
          <h2 className="text-4xl font-black mb-3 text-center lg:text-start">{t.login}</h2>
          <p className={`font-bold text-center lg:text-start ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {userRole === 'CUSTOMER' ? t.customerMode : t.workerMode}
          </p>
        </div>
        <div className="space-y-6">
          {error && <div className="p-4 bg-red-500/10 text-red-500 rounded-2xl font-bold text-sm">{error}</div>}
          <InputField icon={Mail} type="email" placeholder="Email" isDark={isDark} value={email} onChange={(e: any) => setEmail(e.target.value)} />
          <InputField icon={Lock} type="password" placeholder="Password" isDark={isDark} value={password} onChange={(e: any) => setPassword(e.target.value)} />
          
          <div className="flex justify-end px-2">
            <button 
              onClick={() => navigate(AppScreen.RESET_PASSWORD)}
              className="text-sm font-bold text-orange-500 hover:underline"
            >
              {t.forgotPassword}
            </button>
          </div>

          <button 
            onClick={handleEmailLogin} 
            disabled={loading}
            className={`w-full py-6 rounded-3xl font-black text-xl text-white shadow-xl transition-all active:scale-95 ${
              userRole === 'CUSTOMER' ? 'bg-orange-500 shadow-orange-500/30' : 'bg-blue-600 shadow-blue-600/30'
            } ${loading ? 'opacity-50' : ''}`}
          >
            {loading ? '...' : t.continue}
          </button>
          
          <div className="relative flex items-center py-4">
            <div className="flex-grow border-t border-gray-300 dark:border-slate-700"></div>
            <span className="flex-shrink-0 mx-4 text-gray-400 font-bold text-sm">OR</span>
            <div className="flex-grow border-t border-gray-300 dark:border-slate-700"></div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            disabled={loading}
            className={`w-full py-4 rounded-3xl font-black text-lg flex items-center justify-center gap-3 border-2 transition-all active:scale-95 ${
              isDark ? 'bg-slate-900 border-slate-800 hover:bg-slate-800' : 'bg-white border-gray-200 hover:bg-gray-50'
            } ${loading ? 'opacity-50' : ''}`}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
              <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
                <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
                <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
                <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"/>
              </g>
            </svg>
            Continue with Google
          </button>
        </div>
        <button 
          onClick={() => navigate(userRole === 'WORKER' ? AppScreen.REGISTER_WORKER : AppScreen.REGISTER_CUSTOMER)} 
          className="mt-8 text-center w-full font-black text-gray-400"
        >
          {t.noAccount} <span className={userRole === 'CUSTOMER' ? 'text-orange-500' : 'text-blue-600'}>{t.register}</span>
        </button>
      </div>
    );
  };

  const RegisterCustomerScreen = () => {
    const [firstName, setFirstName] = useState(user?.displayName?.split(' ')[0] || '');
    const [lastName, setLastName] = useState(user?.displayName?.split(' ').slice(1).join(' ') || '');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
    const [uploadingImage, setUploadingImage] = useState(false);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      
      setUploadingImage(true);
      try {
        const fileRef = ref(storage, `profiles/${Date.now()}_${file.name}`);
        await uploadBytes(fileRef, file);
        const url = await getDownloadURL(fileRef);
        setPhotoURL(url);
      } catch (err) {
        console.error("Error uploading image:", err);
        setError("Failed to upload image.");
      } finally {
        setUploadingImage(false);
      }
    };

    const handleRegister = async () => {
      if (!firstName.trim()) {
        setError(t.nameRequired || 'First name is required');
        return;
      }
      setLoading(true);
      setError('');
      try {
        let currentUser = user;
        if (!currentUser) {
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          currentUser = userCredential.user;
        }
        
        const userProfile: any = {
          uid: currentUser.uid,
          name: firstName.trim(),
          lastName: lastName.trim(),
          email: currentUser.email || email,
          role: 'CUSTOMER',
          createdAt: new Date().toISOString()
        };
        if (phone.trim()) {
          userProfile.phone = phone.trim();
        }
        if (city.trim()) {
          userProfile.city = city.trim();
        }
        if (photoURL) {
          userProfile.photoURL = photoURL;
        }

        await setDoc(doc(db, 'users', currentUser.uid), userProfile);
        setUser({ ...currentUser, ...userProfile });
        setUserRole('CUSTOMER');
        navigate(AppScreen.HOME);
      } catch (err: any) {
        handleFirestoreError(err, OperationType.CREATE, `users/${user?.uid || 'unknown'}`);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className={`flex flex-col h-screen overflow-y-auto p-8 transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-gray-900'}`} dir={dir}>
        <header className="flex items-center gap-4 mb-10">
          <button onClick={() => { if (user && !user.role) signOut(auth); navigate(AppScreen.AUTH); }} className={`p-3 rounded-2xl ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}><ArrowRight size={24} className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <h2 className="text-2xl font-black">{t.register}</h2>
        </header>
        <div className="space-y-6 pb-12">
          {error && <div className="p-4 bg-red-500/10 text-red-500 rounded-2xl font-bold text-sm">{error}</div>}
          <div className="flex flex-col items-center mb-6">
             <div className="relative group">
                <div className={`w-28 h-28 rounded-full flex items-center justify-center border-4 border-orange-500 overflow-hidden ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}>
                  {uploadingImage ? <Clock className="animate-spin text-orange-500" size={32} /> : photoURL ? <img src={photoURL} alt="Profile" className="w-full h-full object-cover" /> : <User size={48} className="text-gray-400" />}
                </div>
                <label className="absolute bottom-0 right-0 bg-orange-500 text-white p-2 rounded-full border-4 border-white dark:border-slate-950 cursor-pointer">
                  <Camera size={16} />
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
                </label>
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <InputField icon={User} placeholder={t.firstName} isDark={isDark} value={firstName} onChange={(e: any) => setFirstName(e.target.value)} />
            <InputField icon={User} placeholder={t.lastName} isDark={isDark} value={lastName} onChange={(e: any) => setLastName(e.target.value)} />
          </div>
          <InputField icon={Phone} placeholder={t.phone} isDark={isDark} value={phone} onChange={(e: any) => setPhone(e.target.value)} />
          <InputField icon={MapPin} placeholder="City" isDark={isDark} value={city} onChange={(e: any) => setCity(e.target.value)} />
          {!user && (
            <>
              <InputField icon={Mail} type="email" placeholder={t.email} isDark={isDark} value={email} onChange={(e: any) => setEmail(e.target.value)} />
              <InputField icon={Lock} type="password" placeholder={t.password} isDark={isDark} value={password} onChange={(e: any) => setPassword(e.target.value)} />
            </>
          )}
          <button onClick={handleRegister} disabled={loading || uploadingImage} className={`w-full bg-orange-500 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-orange-500/30 active:scale-95 transition-all ${(loading || uploadingImage) ? 'opacity-50' : ''}`}>
            {loading ? '...' : t.continue}
          </button>
        </div>
      </div>
    );
  };

  const RegisterWorkerScreen = () => {
    const [firstName, setFirstName] = useState(user?.displayName?.split(' ')[0] || '');
    const [lastName, setLastName] = useState(user?.displayName?.split(' ').slice(1).join(' ') || '');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('');
    const [email, setEmail] = useState(user?.email || '');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
    const [uploadingImage, setUploadingImage] = useState(false);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      
      setUploadingImage(true);
      try {
        const fileRef = ref(storage, `profiles/${Date.now()}_${file.name}`);
        await uploadBytes(fileRef, file);
        const url = await getDownloadURL(fileRef);
        setPhotoURL(url);
      } catch (err) {
        console.error("Error uploading image:", err);
        setError("Failed to upload image.");
      } finally {
        setUploadingImage(false);
      }
    };

    const handleRegister = async () => {
      if (!firstName.trim()) {
        setError(t.nameRequired || 'First name is required');
        return;
      }
      setLoading(true);
      setError('');
      try {
        let currentUser = user;
        if (!currentUser) {
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          currentUser = userCredential.user;
        }
        
        const userProfile: any = {
          uid: currentUser.uid,
          name: firstName.trim(),
          lastName: lastName.trim(),
          email: currentUser.email || email,
          role: 'WORKER',
          createdAt: new Date().toISOString()
        };
        if (phone.trim()) {
          userProfile.phone = phone.trim();
        }
        if (city.trim()) {
          userProfile.city = city.trim();
        }
        if (photoURL) {
          userProfile.photoURL = photoURL;
        }

        await setDoc(doc(db, 'users', currentUser.uid), userProfile);
        setUser({ ...currentUser, ...userProfile });
        setUserRole('WORKER');
        navigate(AppScreen.WORKER_SUBSCRIPTION);
      } catch (err: any) {
        handleFirestoreError(err, OperationType.CREATE, `users/${user?.uid || 'unknown'}`);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className={`flex flex-col h-screen overflow-y-auto p-8 transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-gray-900'}`} dir={dir}>
        <header className="flex items-center gap-4 mb-10">
          <button onClick={() => { if (user && !user.role) signOut(auth); navigate(AppScreen.AUTH); }} className={`p-3 rounded-2xl ${isDark ? 'bg-slate-900' : 'bg-gray-50'}`}><ArrowRight size={24} className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <h2 className="text-2xl font-black">{t.register}</h2>
        </header>
        <div className="space-y-6 pb-12">
          {error && <div className="p-4 bg-red-500/10 text-red-500 rounded-2xl font-bold text-sm">{error}</div>}
          <div className="flex justify-center gap-8 mb-6">
             <div className="flex flex-col items-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 border-blue-600 overflow-hidden relative ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
                  {uploadingImage ? <Clock className="animate-spin text-blue-600" size={24} /> : photoURL ? <img src={photoURL} alt="Profile" className="w-full h-full object-cover" /> : <User size={32} className="text-gray-400" />}
                  <label className="absolute inset-0 bg-black/20 flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera size={16} />
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploadingImage} />
                  </label>
                </div>
                <p className="text-[10px] font-black mt-1 uppercase tracking-wider">{t.personalPhoto}</p>
             </div>
             <div className="flex flex-col items-center">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center border-4 border-orange-500 overflow-hidden relative ${isDark ? 'bg-slate-950' : 'bg-gray-50'}`}>
                  <ImageIcon size={32} className="text-gray-400" />
                  <button className="absolute inset-0 bg-black/20 flex items-center justify-center text-white opacity-100 transition-opacity"><Camera size={16} /></button>
                </div>
                <p className="text-[10px] font-black mt-1 uppercase tracking-wider">{t.workPhoto}</p>
             </div>
          </div>
          <InputField icon={Building} placeholder={t.businessName} isDark={isDark} accentColor="blue-600" />
          <div className="grid grid-cols-2 gap-4">
            <InputField icon={User} placeholder={t.firstName} isDark={isDark} accentColor="blue-600" value={firstName} onChange={(e: any) => setFirstName(e.target.value)} />
            <InputField icon={User} placeholder={t.lastName} isDark={isDark} accentColor="blue-600" value={lastName} onChange={(e: any) => setLastName(e.target.value)} />
          </div>
          <InputField icon={Phone} placeholder={t.phone} isDark={isDark} accentColor="blue-600" value={phone} onChange={(e: any) => setPhone(e.target.value)} />
          <InputField icon={MapPin} placeholder="City" isDark={isDark} accentColor="blue-600" value={city} onChange={(e: any) => setCity(e.target.value)} />
          {!user && (
            <>
              <InputField icon={Mail} type="email" placeholder={t.email} isDark={isDark} accentColor="blue-600" value={email} onChange={(e: any) => setEmail(e.target.value)} />
              <InputField icon={Lock} type="password" placeholder={t.password} isDark={isDark} accentColor="blue-600" value={password} onChange={(e: any) => setPassword(e.target.value)} />
            </>
          )}
          <InputField icon={MapPin} placeholder={t.fullAddress} isDark={isDark} accentColor="blue-600" />
          <button 
            onClick={getCurrentLocation}
            className={`w-full p-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 font-black transition-all ${
              isDark ? 'bg-blue-900/10 border-blue-800 text-blue-400' : 'bg-blue-50 border-blue-200 text-blue-600'
            }`}
          >
            {locationLoading ? <Clock className="animate-spin" size={20} /> : <LocateFixed size={20} />}
            {workerLocation ? `${t.linked}: ${workerLocation}` : t.gpsLocation}
          </button>
          <div className={`p-6 rounded-3xl border-2 space-y-4 ${
            isDark ? 'bg-blue-500/5 border-blue-500/20' : 'bg-blue-50/50 border-blue-100'
          }`}>
            <h4 className="font-black text-blue-600 flex items-center gap-2"><CreditCard size={18} /> {t.ccpDetails}</h4>
            <input type="text" placeholder={t.accountPlaceholder} className={`w-full p-4 rounded-xl border-2 outline-none font-bold ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-blue-50'}`} />
            <div className="flex gap-2">
              <input type="text" placeholder={t.ccpNumber} className={`flex-1 p-4 rounded-xl border-2 outline-none font-bold ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-blue-50'}`} />
              <input type="text" placeholder={t.key} className={`w-20 p-4 rounded-xl border-2 outline-none font-bold ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-blue-50'}`} />
            </div>
          </div>
          <button onClick={handleRegister} disabled={loading || uploadingImage} className={`w-full bg-blue-600 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-blue-500/30 active:scale-95 transition-all ${(loading || uploadingImage) ? 'opacity-50' : ''}`}>
            {loading ? '...' : t.continue}
          </button>
        </div>
      </div>
    );
  };

  // --- Map View Logic ---

  const MapViewScreen = () => {
    const filteredWorkers = workers.filter(w => !selectedService || w.service === selectedService.id);
    
    return (
      <div className={`h-screen flex flex-col transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white'}`} dir={dir}>
        <header className={`p-6 flex items-center gap-4 border-b ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
          <button onClick={() => navigate(AppScreen.HOME)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'}/></button>
          <h2 className="text-xl font-black">{t.workers} {selectedService ? t.services[selectedService.id] : t.available} {t.workersNear}</h2>
        </header>
        
        <div className="flex-1 relative overflow-hidden bg-slate-200 dark:bg-slate-900">
           <div className={`absolute inset-0 opacity-40 pointer-events-none transition-all ${isDark ? 'invert grayscale' : ''}`} 
                style={{ backgroundImage: `url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/3.05,36.75,12/400x800?access_token=none')`, backgroundSize: 'cover' }}>
           </div>

           <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-10 pointer-events-none">
             {Array.from({length: 144}).map((_, i) => <div key={i} className="border border-slate-400"></div>)}
           </div>

           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-xl animate-pulse"></div>
              <span className="text-[10px] font-black bg-blue-500 text-white px-2 py-0.5 rounded-full mt-1">{t.yourLocation}</span>
           </div>

           {filteredWorkers.map(worker => (
             <button 
                key={worker.id}
                onClick={() => setSelectedWorker(worker)}
                className="absolute flex flex-col items-center transition-transform hover:scale-110 active:scale-90"
                style={{ top: `${worker.lat}%`, left: `${worker.lng}%` }}
             >
                <div className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center bg-white shadow-2xl overflow-hidden ${
                  selectedWorker?.id === worker.id ? 'border-orange-500 scale-110' : 'border-gray-100'
                }`}>
                  <img src={worker.photoURL || worker.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Worker"} className="w-full h-full object-cover" alt={worker.name} />
                </div>
                <div className="bg-white dark:bg-slate-800 px-3 py-1 rounded-full shadow-lg border dark:border-slate-700 mt-2 flex items-center gap-1">
                  <Star size={10} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-[10px] font-black">{worker.rating}</span>
                </div>
             </button>
           ))}

           <WorkerProfileModal 
            worker={selectedWorker} 
            isDark={isDark} 
            onClose={() => setSelectedWorker(null)} 
            onBook={() => navigate(AppScreen.BOOKING_FLOW)} 
            reviews={reviews}
            onAddReview={(rating, comment) => {
              const newReview: Review = {
                id: Date.now().toString(),
                workerId: selectedWorker.id,
                customerName: t.customerName,
                rating,
                comment,
                date: new Date().toISOString().split('T')[0]
              };
              setReviews([newReview, ...reviews]);
            }}
            t={t}
            dir={dir}
           />
        </div>
        
        <BottomNav active={screen} onChange={navigate} isDark={isDark} role="CUSTOMER" t={t} />
      </div>
    );
  };

  // --- Worker Dashboard Views ---

  const WorkerDashboard = () => (
    <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
      <header className={`p-8 pt-12 rounded-b-[40px] shadow-sm mb-8 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-black">{t.welcome} 🛠️</h1>
            <div className="flex items-center gap-2 mt-1">
              <div className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
              <p className={`font-bold text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {isAvailable ? t.availableNow : t.busyNow}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={toggleDark} className={`p-3 rounded-2xl transition-all ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-gray-100 text-slate-700'}`}>
              {isDark ? <Sun /> : <Moon />}
            </button>
            <button onClick={() => setShowLangModal(true)} className={`p-3 rounded-2xl transition-all ${isDark ? 'bg-slate-800 text-white' : 'bg-gray-100 text-slate-700'}`}>
              <Globe size={24} />
            </button>
          </div>
        </div>
      </header>
      <div className="px-8 grid grid-cols-2 gap-4 mb-10">
        <div className="p-6 bg-blue-600 text-white rounded-[32px] shadow-xl shadow-blue-500/20">
          <Banknote className="mb-4" />
          <h4 className="text-2xl font-black">{allOrders.filter(o => o.status === 'Done').reduce((acc, curr) => acc + curr.cost, 0)} {t.currency}</h4>
          <p className="text-xs opacity-80 font-bold">{t.totalEarnings}</p>
        </div>
        <div className="p-6 bg-slate-900 text-white rounded-[32px] shadow-xl">
          <TrendingUp className="mb-4 text-green-400" />
          <h4 className="text-2xl font-black">{allOrders.filter(o => o.status === 'Done').length}</h4>
          <p className="text-xs opacity-80 font-bold">{t.completedJobs}</p>
        </div>
      </div>
      <div className="px-8">
        <h3 className="text-2xl font-black mb-6">{t.pending}</h3>
        <div className="space-y-4">
          {allOrders.filter(o => o.status === 'Pending').length === 0 ? (
            <div className="p-10 text-center border-2 border-dashed rounded-[32px] border-gray-200 dark:border-slate-800">
               <p className="text-gray-400 font-bold">{t.noNewOrders}</p>
            </div>
          ) : (
            allOrders.filter(o => o.status === 'Pending').map(booking => (
              <div key={booking.id} className={`p-6 rounded-[32px] border transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
                <div className="flex justify-between mb-2">
                  <h4 className="font-black text-lg">{booking.customerName}</h4>
                  <span className="text-blue-600 font-black">{booking.cost} {t.currency}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 font-black mb-1">{booking.serviceName}</p>
                <p className="text-gray-400 text-sm font-bold flex items-center gap-2 mb-6">
                  <MapPin size={14}/> 
                  <span className="italic opacity-70">{t.addressHidden}</span>
                </p>
                <div className="flex gap-3">
                  <button onClick={() => updateOrderStatus(booking.id, 'Active')} className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-black text-sm active:scale-95 transition-all">{t.accept}</button>
                  <button onClick={() => updateOrderStatus(booking.id, 'Cancelled')} className={`flex-1 py-3 rounded-2xl font-black text-sm active:scale-95 transition-all ${isDark ? 'bg-red-500/10 text-red-500' : 'bg-red-50 text-red-500'}`}>{t.reject}</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <BottomNav active={screen} onChange={navigate} isDark={isDark} role="WORKER" t={t} />
    </div>
  );

  const WorkerBookings = () => (
    <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
      <header className="p-8 pt-12 mb-4"><h2 className="text-3xl font-black">{t.activeBookings}</h2></header>
      <div className="px-8 space-y-4">
        {allOrders.filter(o => o.status === 'Active' || o.status === 'AwaitingConfirmation').length === 0 ? (
          <div className="p-10 text-center border-2 border-dashed rounded-[35px] border-gray-200 dark:border-slate-800">
            <p className="text-gray-400 font-bold">{t.noActiveBookings}</p>
          </div>
        ) : (
          allOrders.filter(o => o.status === 'Active' || o.status === 'AwaitingConfirmation').map(booking => (
            <div key={booking.id} className={`p-6 rounded-[35px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-black text-xl mb-1">{booking.customerName}</h4>
                  <p className="text-gray-400 text-sm font-bold">{booking.date}</p>
                  <p className="text-blue-500 font-bold text-xs mt-2 flex items-center gap-1"><MapPin size={14}/> {booking.location}</p>
                </div>
                <button 
                  onClick={() => navigate(AppScreen.CHAT)}
                  className="p-4 bg-orange-100 text-orange-600 rounded-2xl active:scale-90 transition-all flex flex-col items-center gap-1"
                >
                  <MessageSquare size={24} />
                  <span className="text-[8px] font-black">{t.contactSupport}</span>
                </button>
              </div>
              {booking.status === 'AwaitingConfirmation' ? (
                <div className="w-full bg-yellow-500/10 text-yellow-600 py-4 rounded-2xl font-black text-center border border-yellow-500/20">
                  {language === 'ar' ? 'بانتظار تأكيد الزبون لتحويل الرصيد' : language === 'fr' ? 'En attente de confirmation du client' : 'Awaiting customer confirmation for payment'}
                </div>
              ) : (
                <button onClick={() => {
                  updateOrderStatus(booking.id, 'AwaitingConfirmation');
                  alert(language === 'ar' ? 'بانتظار تأكيد الزبون لتحويل الرصيد' : language === 'fr' ? 'En attente de confirmation du client' : 'Awaiting customer confirmation for payment');
                }} className="w-full bg-green-500 text-white py-4 rounded-2xl font-black shadow-lg shadow-green-500/20 active:scale-95 transition-all">{t.completeService}</button>
              )}
            </div>
          ))
        )}
      </div>
      <BottomNav active={screen} onChange={navigate} isDark={isDark} role="WORKER" t={t} />
    </div>
  );

  const WorkerStats = () => {
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [withdrawAmount, setWithdrawAmount] = useState('');
    const [isWithdrawing, setIsWithdrawing] = useState(false);

    const totalEarnings = allOrders.filter(o => o.status === 'Done').reduce((acc, curr) => acc + curr.cost, 0);
    const totalWithdrawn = withdrawals.reduce((acc, curr) => acc + curr.amount, 0);
    const availableBalance = totalEarnings - totalWithdrawn;

    const handleConfirmWithdraw = () => {
      const amount = parseInt(withdrawAmount);
      if (isNaN(amount) || amount <= 0 || amount > availableBalance) return;

      setIsWithdrawing(true);
      setTimeout(() => {
        const newWithdrawal = {
          id: `w${Date.now()}`,
          amount: amount,
          date: new Date().toISOString().split('T')[0],
          status: 'Pending'
        };
        setWithdrawals([newWithdrawal, ...withdrawals]);
        setIsWithdrawing(false);
        setShowWithdrawModal(false);
        setWithdrawAmount('');
      }, 2000);
    };

    // Combine and sort transactions
    const transactions = [
      ...allOrders.filter(o => o.status === 'Done').map(o => ({
        id: o.id,
        type: 'income',
        label: o.serviceName,
        amount: o.cost,
        date: o.date.split(' ')[0]
      })),
      ...withdrawals.map(w => ({
        id: w.id,
        type: 'withdrawal',
        label: t.withdrawEarnings + ' (CCP)',
        amount: w.amount,
        date: w.date
      }))
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
      <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 mb-8 flex justify-between items-center">
          <h2 className="text-3xl font-black">{t.stats} 💳</h2>
        </header>
        <div className="px-8 space-y-6">
          <div className="p-10 bg-blue-600 rounded-[40px] text-white text-center shadow-2xl shadow-blue-500/30">
            <p className="opacity-80 font-bold mb-2 uppercase tracking-tighter text-sm">{t.withdrawableBalance}</p>
            <h3 className="text-5xl font-black mb-8">{availableBalance} {t.currency}</h3>
            <button 
              onClick={() => setShowWithdrawModal(true)}
              className="bg-white text-blue-600 w-full py-5 rounded-3xl font-black text-lg active:scale-95 transition-all"
            >
              {t.withdrawEarnings}
            </button>
          </div>
          <div className={`p-8 rounded-[40px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <h4 className="font-black mb-6 text-xl">{t.transactionHistory}</h4>
            <div className="space-y-1">
              {transactions.map(item => (
                <div key={item.id} className={`flex justify-between items-center py-4 border-b last:border-0 ${isDark ? 'border-slate-800' : 'border-gray-50'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-xl ${item.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                      {item.type === 'income' ? <Plus size={18}/> : <Minus size={18}/>}
                    </div>
                    <div>
                      <p className="font-black text-sm">{item.label}</p>
                      <p className="text-[10px] text-gray-400 font-bold">{item.date}</p>
                    </div>
                  </div>
                  <span className={`font-black ${item.type === 'income' ? 'text-green-600' : 'text-orange-600'}`}>
                    {item.type === 'income' ? '+' : '-'}{item.amount} {t.currency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Withdraw Modal */}
        {showWithdrawModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className={`w-full max-w-sm rounded-[40px] p-8 shadow-2xl animate-in zoom-in-95 duration-300 ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-gray-900'}`}>
              <h3 className="text-2xl font-black mb-6 text-center">{t.withdrawEarnings}</h3>
              
              <div className="text-center mb-8">
                <p className="text-gray-400 font-bold text-sm mb-1">{t.withdrawableBalance}</p>
                <p className="text-3xl font-black text-blue-600">{availableBalance} {t.currency}</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className={`p-4 rounded-2xl border-2 transition-all focus-within:border-blue-500 ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-100'}`}>
                  <input 
                    type="number" 
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="0.00"
                    className="bg-transparent outline-none w-full font-black text-xl text-center"
                  />
                </div>
                {parseInt(withdrawAmount) > availableBalance && (
                  <p className="text-red-500 text-xs font-bold text-center animate-pulse">
                    {t.insufficientBalance}
                  </p>
                )}

                {/* Info Card */}
                <div className={`p-4 rounded-2xl border flex gap-3 ${isDark ? 'bg-blue-900/20 border-blue-800/50' : 'bg-blue-50 border-blue-100'}`}>
                  <Info className="text-blue-500 shrink-0" size={20} />
                  <p className="text-[11px] font-bold text-blue-600 leading-relaxed">
                    سيتم التحويل إلى CCP: 0012345678 | المفتاح: 42 | الاسم: حميد بن جيلالي
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setShowWithdrawModal(false)}
                  className={`flex-1 py-4 rounded-2xl font-black transition-all active:scale-95 ${isDark ? 'bg-slate-800' : 'bg-gray-100'}`}
                >
                  {t.cancel}
                </button>
                <button 
                  onClick={handleConfirmWithdraw}
                  disabled={isWithdrawing || !withdrawAmount || parseInt(withdrawAmount) <= 0 || parseInt(withdrawAmount) > availableBalance}
                  className={`flex-1 py-4 rounded-2xl font-black text-white transition-all active:scale-95 flex items-center justify-center gap-2 ${
                    isWithdrawing || !withdrawAmount || parseInt(withdrawAmount) <= 0 || parseInt(withdrawAmount) > availableBalance
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-blue-600 shadow-lg shadow-blue-500/20'
                  }`}
                >
                  {isWithdrawing ? <Clock className="animate-spin" size={20} /> : null}
                  {t.confirmPayment}
                </button>
              </div>
            </div>
          </div>
        )}

        <BottomNav active={screen} onChange={navigate} isDark={isDark} role="WORKER" t={t} />
      </div>
    );
  };

  const WorkerPortfolio = () => {
    const [showAddPrice, setShowAddPrice] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const deletePrice = (id: string) => {
      setPortfolioPrices(portfolioPrices.filter(p => p.id !== id));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPortfolioImages([...portfolioImages, reader.result as string]);
        };
        reader.readAsDataURL(file);
      }
    };

    const deleteImage = (index: number) => {
      setPortfolioImages(portfolioImages.filter((_, i) => i !== index));
    };

    return (
      <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 text-center relative">
          <button 
            onClick={() => navigate(AppScreen.EDIT_PROFILE)}
            className={`absolute top-12 ${dir === 'rtl' ? 'left-8' : 'right-8'} p-3 rounded-2xl bg-blue-600 text-white shadow-lg active:scale-90 transition-all z-10`}
          >
            <Pencil size={20} />
          </button>
          
          <button 
            onClick={() => setShowLangModal(true)}
            className={`absolute top-12 ${dir === 'rtl' ? 'right-8' : 'left-8'} p-3 rounded-2xl bg-gray-100 text-slate-800 dark:bg-slate-800 dark:text-white shadow-sm active:scale-90 transition-all z-10`}
          >
            <Globe size={20} />
          </button>

          <div className="relative inline-block mb-6">
            <img src={user?.photoURL || "https://api.dicebear.com/7.x/avataaars/svg?seed=Worker"} className="w-32 h-32 rounded-full border-4 border-blue-600 bg-white object-cover" alt="Avatar" />
            <div className="absolute bottom-1 right-1 bg-green-500 text-white p-2 rounded-full border-2 border-white"><CheckCircle2 size={16}/></div>
          </div>
          <h2 className="text-3xl font-black mb-1 flex items-center justify-center gap-2">
            {user?.name || t.workerName}
            <div className="flex items-center gap-1 bg-blue-500/10 text-blue-500 px-2 py-1 rounded-lg text-[10px] font-black">
              <CheckCircle2 size={12} />
              {t.verifiedWorker}
            </div>
          </h2>
          <p className="text-gray-400 font-black mb-6">{user?.city || t.workerTitle}</p>
          
          <div className={`mx-auto max-w-xs p-4 rounded-3xl flex items-center justify-between shadow-sm border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${isAvailable ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
              <span className="font-black">{isAvailable ? t.availableNow : t.busyNow}</span>
            </div>
            <button 
              onClick={() => setIsAvailable(!isAvailable)}
              className={`relative w-14 h-8 rounded-full transition-all ${isAvailable ? 'bg-green-500' : 'bg-gray-300 dark:bg-slate-700'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-md ${isAvailable ? (dir === 'rtl' ? 'right-7' : 'left-7') : (dir === 'rtl' ? 'right-1' : 'left-1')}`}></div>
            </button>
          </div>
        </header>
        
        <div className="px-8 space-y-8">
          <div className="flex justify-between items-center">
            <h4 className="text-xl font-black">{t.portfolio}</h4>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              className="hidden" 
              accept="image/*"
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="text-blue-600 font-black flex items-center gap-1 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-xl"
            >
              <Plus size={18}/> {t.add}
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {portfolioImages.map((img, index) => (
              <div key={index} className="relative group aspect-square rounded-3xl overflow-hidden border-2 border-gray-100 dark:border-slate-800 shadow-sm">
                <img src={img} className="w-full h-full object-cover" alt={`Portfolio ${index}`} referrerPolicy="no-referrer" />
                <button 
                  onClick={() => deleteImage(index)}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
            <button 
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-square rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all hover:bg-blue-500/5 ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-200'}`}
            >
              <ImageIcon className="text-gray-300" size={32} />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.addImage}</span>
            </button>
          </div>
          
          <div className={`p-8 rounded-[40px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-black">{t.priceList}</h4>
              <button onClick={() => setShowAddPrice(true)} className="bg-blue-100 text-blue-600 p-2 rounded-xl active:scale-90 transition-all"><Plus size={20} /></button>
            </div>
            <div className="space-y-4">
              {portfolioPrices.map(item => (
                <div key={item.id} className="flex justify-between items-center font-bold">
                  <span className="text-gray-400">{item.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-blue-600">{item.price} دج</span>
                    <button onClick={() => deletePrice(item.id)} className="text-red-400 hover:text-red-600 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Worker Reviews Section (Read-only) */}
          <div className={`p-8 rounded-[40px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
            <h4 className="text-xl font-black mb-6 flex items-center gap-2">
              <Star size={24} className="text-yellow-400 fill-yellow-400" />
              {t.reviews}
            </h4>
            <div className="space-y-6">
              {reviews.filter(r => r.workerId === '1').length > 0 ? (
                reviews.filter(r => r.workerId === '1').map(review => (
                  <div key={review.id} className="border-b border-gray-50 dark:border-slate-800 last:border-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-black text-sm">{review.customerName}</span>
                      <span className="text-[10px] text-gray-400 font-bold">{review.date}</span>
                    </div>
                    <div className="mb-2">
                      <StarRating rating={review.rating} size={14} />
                    </div>
                    <p className={`text-sm font-bold leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{review.comment}</p>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400 font-bold py-4">{t.noReviews}</p>
              )}
            </div>
          </div>
          
          <button onClick={() => { signOut(auth); navigate(AppScreen.AUTH); }} className="w-full bg-red-500/10 text-red-500 py-6 rounded-3xl font-black active:scale-95 transition-all">{t.logout}</button>
        </div>
        
        {showAddPrice && <AddPriceModal onClose={() => setShowAddPrice(false)} />}
        <BottomNav active={screen} onChange={navigate} isDark={isDark} role="WORKER" t={t} />
      </div>
    );
  };

  // --- Shared Views ---

  const EditProfileScreen = () => {
    const isWorker = userRole === 'WORKER';
    const backScreen = isWorker ? AppScreen.WORKER_PORTFOLIO : AppScreen.PROFILE;
    const accentColor = isWorker ? 'blue-600' : 'orange-500';
    const buttonBgClass = isWorker ? 'bg-blue-600 shadow-blue-500/20' : 'bg-orange-500 shadow-orange-500/20';

    const [editName, setEditName] = useState(user?.name || '');
    const [editPhone, setEditPhone] = useState(user?.phone || '');
    const [editCity, setEditCity] = useState(user?.city || '');
    const [editPhoto, setEditPhoto] = useState(user?.photoURL || '');
    const [isSaving, setIsSaving] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !user?.uid) return;
      
      try {
        setIsSaving(true);
        const storageRef = ref(storage, `profile_images/${user.uid}_${Date.now()}`);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);
        setEditPhoto(downloadURL);
      } catch (error) {
        console.error("Error uploading image:", error);
      } finally {
        setIsSaving(false);
      }
    };

    const handleSave = async () => {
      if (!user?.uid) return;
      try {
        setIsSaving(true);
        const userRef = doc(db, 'users', user.uid);
        await updateDoc(userRef, {
          name: editName,
          phone: editPhone,
          city: editCity,
          photoURL: editPhoto
        });
        navigate(backScreen);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user?.uid}`);
      } finally {
        setIsSaving(false);
      }
    };

    return (
      <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 flex items-center gap-4">
          <button onClick={() => navigate(backScreen)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <h2 className="text-2xl font-black">{t.editProfile}</h2>
        </header>
        <div className="px-8 space-y-6">
          <div className="flex flex-col items-center mb-6">
             <div className="relative group">
                <img 
                  src={editPhoto || (isWorker ? "https://api.dicebear.com/7.x/avataaars/svg?seed=Worker" : "https://api.dicebear.com/7.x/avataaars/svg?seed=Islam")} 
                  className={`w-28 h-28 rounded-full border-4 object-cover ${isWorker ? 'border-blue-600' : 'border-orange-500'}`} 
                  alt="Avatar" 
                />
                <button onClick={() => fileInputRef.current?.click()} className={`absolute bottom-0 right-0 ${isWorker ? 'bg-blue-600' : 'bg-orange-500'} text-white p-2 rounded-full border-4 border-white dark:border-slate-950 shadow-lg`}>
                  <Camera size={16} />
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
             </div>
          </div>

          {isWorker && (
            <InputField icon={Building} placeholder={t.businessName} isDark={isDark} defaultValue="ورشة حميد للكهرباء" accentColor={accentColor} />
          )}
          
          <div className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <User size={20} className={`text-${accentColor}`} />
            <input 
              type="text" 
              placeholder={t.fullName} 
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full bg-transparent outline-none font-bold placeholder-gray-400" 
            />
          </div>

          <div className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <Phone size={20} className={`text-${accentColor}`} />
            <input 
              type="text" 
              placeholder={t.phone} 
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              className="w-full bg-transparent outline-none font-bold placeholder-gray-400" 
            />
          </div>

          <div className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <MapPin size={20} className={`text-${accentColor}`} />
            <input 
              type="text" 
              placeholder="City" 
              value={editCity}
              onChange={(e) => setEditCity(e.target.value)}
              className="w-full bg-transparent outline-none font-bold placeholder-gray-400" 
            />
          </div>

          <div className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 opacity-50'}`}>
            <Mail size={20} className={`text-${accentColor}`} />
            <input 
              type="text" 
              placeholder={t.email} 
              value={user?.email || ''}
              disabled
              className="w-full bg-transparent outline-none font-bold placeholder-gray-400" 
            />
          </div>
          
          {isWorker && (
            <>
              <div className={`p-6 rounded-3xl border-2 space-y-4 ${
                isDark ? 'bg-blue-500/5 border-blue-500/20' : 'bg-blue-50/50 border-blue-100'
              }`}>
                <h4 className="font-black text-blue-600 flex items-center gap-2"><CreditCard size={18} /> {t.ccpDetails}</h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-black text-gray-400 mb-1 mr-2">{t.accountName}</p>
                    <input type="text" placeholder={t.accountPlaceholder} className={`w-full p-4 rounded-xl border-2 outline-none font-bold ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-blue-50'}`} defaultValue="حميد بن جيلالي" />
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <p className="text-[10px] font-black text-gray-400 mb-1 mr-2">رقم الحساب CCP</p>
                      <input type="text" placeholder="رقم الحساب" className={`w-full p-4 rounded-xl border-2 outline-none font-bold ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-blue-50'}`} defaultValue="0012345678" />
                    </div>
                    <div className="w-24">
                      <p className="text-[10px] font-black text-gray-400 mb-1 mr-2">{t.key}</p>
                      <input type="text" placeholder={t.key} className={`w-full p-4 rounded-xl border-2 outline-none font-bold text-center ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-blue-50'}`} defaultValue="42" />
                    </div>
                  </div>
                </div>
              </div>

              <div className={`p-5 rounded-3xl border-2 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
                <h4 className="font-black mb-3 flex items-center gap-2"><Info size={18} className="text-blue-600" /> {t.professionalBio}</h4>
                <textarea 
                  className={`w-full bg-transparent outline-none font-bold h-24 resize-none ${isDark ? 'text-white' : 'text-gray-900'}`}
                  placeholder={t.bioPlaceholder}
                  defaultValue={t.workerBio}
                ></textarea>
              </div>
            </>
          )}

          {/* Change Password Section */}
          <div className={`p-6 rounded-3xl border-2 space-y-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-gray-50 border-gray-100'}`}>
             <h4 className="font-black flex items-center gap-2 mb-2"><Lock size={18} className={isWorker ? "text-blue-600" : "text-orange-500"} /> {t.changePassword}</h4>
             <InputField icon={Lock} type="password" placeholder={t.currentPassword} isDark={isDark} accentColor={accentColor} />
             <InputField icon={Lock} type="password" placeholder={t.newPassword} isDark={isDark} accentColor={accentColor} />
             <InputField icon={Lock} type="password" placeholder={t.confirmPassword} isDark={isDark} accentColor={accentColor} />
          </div>

          <button 
            onClick={handleSave} 
            disabled={isSaving}
            className={`w-full ${buttonBgClass} text-white py-6 rounded-3xl font-black text-xl shadow-xl active:scale-95 transition-all disabled:opacity-50`}
          >
            {isSaving ? '...' : t.saveChanges}
          </button>
        </div>
      </div>
    );
  };

  const AddressesScreen = () => (
    <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
      <header className="p-8 pt-12 flex items-center gap-4">
        <button onClick={() => navigate(AppScreen.PROFILE)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
        <h2 className="text-2xl font-black">{t.myAddresses}</h2>
      </header>
      <div className="px-8 space-y-4">
        {[
          { label: t.homeLabel, address: t.homeAddress },
          { label: t.workLabel, address: t.workAddressVal }
        ].map((addr, idx) => (
          <div key={idx} className={`p-6 rounded-[32px] border flex justify-between items-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
            <div>
              <h4 className="font-black text-lg">{addr.label}</h4>
              <p className="text-gray-400 text-sm font-bold">{addr.address}</p>
            </div>
            <button className="text-red-500"><Trash2 size={20} /></button>
          </div>
        ))}
        <button className="w-full border-2 border-dashed border-gray-300 dark:border-slate-700 py-6 rounded-[32px] font-black text-gray-400 flex items-center justify-center gap-2">
          <Plus size={20} /> {t.add}
        </button>
      </div>
    </div>
  );

  const CouponsScreen = () => (
    <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
      <header className="p-8 pt-12 flex items-center gap-4">
        <button onClick={() => navigate(AppScreen.PROFILE)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
        <h2 className="text-2xl font-black">{t.coupons}</h2>
      </header>
      <div className="px-8 space-y-4">
        {[
          { code: 'KHADAM10', discount: '10%', desc: t.firstBuildingDiscount },
          { code: 'ZAP500', discount: `500 ${t.currency}`, desc: t.electricalDiscount }
        ].map((coupon, idx) => (
          <div key={idx} className={`p-6 rounded-[35px] border relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
            <div className="absolute top-0 right-0 w-2 h-full bg-orange-500"></div>
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-black text-2xl text-orange-500">{coupon.discount}</h4>
                <p className="font-black mt-1">{coupon.desc}</p>
                <div className="mt-4 flex items-center gap-2 bg-gray-100 dark:bg-slate-800 px-4 py-2 rounded-xl w-fit">
                   <span className="font-black text-sm uppercase tracking-widest">{coupon.code}</span>
                   <Copy size={14} className="text-gray-400" />
                </div>
              </div>
              <Ticket size={48} className="text-gray-100 dark:text-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ReferralScreen = () => (
    <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
      <header className="p-8 pt-12 flex items-center gap-4">
        <button onClick={() => navigate(AppScreen.PROFILE)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
        <h2 className="text-2xl font-black">{t.inviteFriend}</h2>
      </header>
      <div className="px-8 text-center mt-10">
        <div className="w-48 h-48 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
           <Gift size={80} className="text-orange-500" />
        </div>
        <h3 className="text-3xl font-black mb-4">اكسب 1000 دج!</h3>
        <p className="text-gray-400 font-bold mb-10 px-6">شارك كود الدعوة الخاص بك مع أصدقائك واحصل على رصيد مجاني عند أول حجز لهم.</p>
        <div className={`p-6 rounded-[35px] border-2 border-dashed flex items-center justify-between mb-8 ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-200'}`}>
          <span className="font-black text-2xl tracking-widest uppercase">ISLAM2024</span>
          <button className="bg-orange-500 text-white p-3 rounded-2xl"><Copy size={20}/></button>
        </div>
        <button className="w-full bg-slate-900 dark:bg-orange-600 text-white py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-3">
          <Share2 size={24} /> مشاركة الرابط
        </button>
      </div>
    </div>
  );

  const CustomerHome = () => {
    const [tempQuery, setTempQuery] = useState(searchQuery);
    const [isSearching, setIsSearching] = useState(false);
    
    const filteredWorkers = workers.filter(w => 
      w.name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
      w.service?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSearchTrigger = () => {
      if (tempQuery.trim()) {
        setIsSearching(true);
        setTimeout(() => {
          setSearchQuery(tempQuery);
          setIsSearching(false);
        }, 300);
      } else {
        setSearchQuery('');
      }
    };

    const clearSearch = () => {
      setTempQuery('');
      setSearchQuery('');
    };

    return (
      <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className={`p-8 pt-12 rounded-b-[50px] shadow-sm mb-8 transition-all ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-black mb-1">{t.appTitle} 🛠️</h1>
              <p className={`font-bold text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.greeting}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowLangModal(true)} className={`p-3 rounded-2xl transition-all ${isDark ? 'bg-slate-800 text-white' : 'bg-gray-100 text-slate-700'}`}>
                <Globe size={24} />
              </button>
              <button onClick={toggleDark} className={`p-3 rounded-2xl transition-all ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-gray-100 text-slate-700'}`}>
                {isDark ? <Sun /> : <Moon />}
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {/* SOS Button */}
            <button 
              onClick={() => {
                setInitialChatMessage(language === 'ar' ? 'لدي حالة طوارئ مستعجلة، أحتاج إلى...' : language === 'fr' ? 'J\'ai une urgence, j\'ai besoin de...' : 'I have an emergency, I need...');
                setActiveChatOrderId(null);
                navigate(AppScreen.CHAT);
              }}
              className="w-full p-6 rounded-[32px] flex items-center justify-between transition-all active:scale-95 shadow-xl bg-red-600 text-white shadow-red-500/40 animate-pulse"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-white/20">
                  <AlertTriangle size={28} />
                </div>
                <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
                  <h4 className="text-xl font-black">{language === 'ar' ? 'طلب طوارئ مستعجل (SOS)' : language === 'fr' ? 'Demande d\'urgence (SOS)' : 'Emergency Request (SOS)'}</h4>
                  <p className="text-xs font-bold opacity-80">{language === 'ar' ? 'طلب نجدة فورية لأعطال طارئة' : language === 'fr' ? 'Demande immédiate pour panne urgente' : 'Immediate request for urgent repairs'}</p>
                </div>
              </div>
              <ArrowRight size={24} className={dir === 'rtl' ? 'rotate-180' : ''} />
            </button>

            <div className={`relative flex items-center p-3 rounded-[32px] border-2 transition-all shadow-sm focus-within:shadow-orange-500/10 ${
              isDark ? 'bg-slate-800 border-slate-700 focus-within:border-orange-500' : 'bg-gray-50 border-gray-100 focus-within:border-orange-500'
            }`}>
              <button 
                onClick={handleSearchTrigger}
                className={`text-orange-500 hover:scale-110 transition-transform active:scale-90 ${dir === 'rtl' ? 'ml-3' : 'mr-3'}`}
              >
                {isSearching ? <Clock className="animate-spin" size={24} /> : <Search size={24} />}
              </button>
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                value={tempQuery}
                onChange={(e) => setTempQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearchTrigger()}
                className="bg-transparent outline-none flex-1 font-bold text-lg placeholder:text-gray-400/60" 
              />
              {tempQuery && (
                <button onClick={clearSearch} className="mx-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <XCircle size={22} />
                </button>
              )}
            </div>
            {!searchQuery && (
               <div className="flex gap-2 overflow-x-auto hide-scrollbar py-2">
                 {t.tags.map((tag: string) => (
                   <button 
                    key={tag} 
                    onClick={() => { setTempQuery(tag); setSearchQuery(tag); }}
                    className={`px-5 py-2 rounded-full font-black text-xs whitespace-nowrap transition-all border ${
                      isDark ? 'bg-slate-800 border-slate-700 text-gray-400' : 'bg-gray-100 border-gray-200 text-gray-600'
                    }`}
                   >
                     #{tag}
                   </button>
                 ))}
               </div>
            )}
          </div>
        </header>

        {searchQuery ? (
          <div className="px-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black">{t.searchResults} "{searchQuery}"</h3>
                <p className="text-xs text-gray-400 font-bold mt-1">وجدنا {filteredWorkers.length} {t.workersFound}</p>
              </div>
              <button onClick={clearSearch} className="bg-orange-50 dark:bg-orange-500/10 p-2 rounded-xl text-orange-500 hover:rotate-90 transition-all">
                <Filter size={20} />
              </button>
            </div>
            
            {filteredWorkers.length > 0 ? (
              <div className="space-y-4">
                {filteredWorkers.map(worker => (
                  <button 
                    key={worker.id} 
                    onClick={() => { setSelectedWorker(worker); setSelectedService(SERVICES.find(s => s.id === worker.service) || null); }}
                    className={`w-full p-5 rounded-[35px] border-2 flex items-center gap-5 transition-all hover:border-orange-500 group active:scale-95 ${
                      isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'
                    } ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                  >
                    <div className="relative">
                      <img src={worker.photoURL || worker.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Worker"} className="w-20 h-20 rounded-[28px] border-4 border-orange-500/5 bg-slate-50 shadow-md group-hover:scale-105 transition-transform object-cover" alt="" />
                      <div className={`absolute -bottom-1 bg-green-500 w-5 h-5 rounded-full border-4 border-white dark:border-slate-900 shadow-sm ${dir === 'rtl' ? '-left-1' : '-right-1'}`}></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-black text-xl leading-none">{worker.name}</h4>
                        <CheckCircle2 size={16} className="text-blue-500" />
                      </div>
                      <p className="text-orange-500 text-sm font-black uppercase tracking-wider mb-2">{t.services[worker.service]}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-500/10 px-2 py-0.5 rounded-lg">
                          <Star size={12} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-xs font-black text-yellow-700 dark:text-yellow-500">{worker.rating}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-black">({worker.jobs} {t.jobsCompleted})</span>
                      </div>
                    </div>
                    <div className="bg-gray-50 dark:bg-slate-800 p-3 rounded-2xl text-gray-300 group-hover:text-orange-500 group-hover:bg-orange-50 transition-all">
                      <ChevronRight size={24} className={dir === 'rtl' ? '' : 'rotate-180'} />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-16 text-center border-4 border-dashed rounded-[50px] border-gray-200 dark:border-slate-800 flex flex-col items-center gap-5">
                <div className="w-24 h-24 bg-gray-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-gray-300">
                  <Search size={48} />
                </div>
                <div>
                  <h4 className="text-xl font-black mb-2">{t.noResults}</h4>
                  <p className="text-gray-400 font-bold px-4 leading-relaxed">{t.noResultsDesc}</p>
                </div>
                <button onClick={clearSearch} className="px-10 py-4 bg-slate-900 dark:bg-orange-600 text-white rounded-2xl font-black shadow-xl transition-all active:scale-95">{t.backToCategories}</button>
              </div>
            )}
          </div>
        ) : (
          <div className="px-8 grid grid-cols-2 gap-6 mb-10 animate-in fade-in duration-300">
            {SERVICES.map((s) => (
              <button key={s.id} onClick={() => { setSelectedService(s); navigate(AppScreen.MAP_VIEW); }} className={`p-8 rounded-[45px] border-2 transition-all hover:scale-105 hover:border-orange-500/30 flex flex-col items-center gap-5 ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'
              }`}>
                <div className="w-20 h-20 rounded-[28px] flex items-center justify-center shadow-xl" style={{ backgroundColor: `${s.color}15`, color: s.color }}>
                  {getIcon(s.icon, 40)}
                </div>
                <span className="font-black text-xl text-center leading-tight">{t.services[s.id]}</span>
              </button>
            ))}
          </div>
        )}
        
        <WorkerProfileModal 
          worker={selectedWorker} 
          isDark={isDark} 
          onClose={() => setSelectedWorker(null)} 
          onBook={() => navigate(AppScreen.BOOKING_FLOW)} 
          reviews={reviews}
          onAddReview={(rating, comment) => {
            const newReview: Review = {
              id: Date.now().toString(),
              workerId: selectedWorker.id,
              customerName: t.customerName, // Current user name
              rating,
              comment,
              date: new Date().toISOString().split('T')[0]
            };
            setReviews([newReview, ...reviews]);
          }}
          t={t}
          dir={dir}
        />

        <BottomNav active={screen} onChange={navigate} isDark={isDark} role="CUSTOMER" t={t} />
      </div>
    );
  };

  const CustomerHistory = () => {
    const activeOrders = allOrders.filter(o => ['Active', 'Pending', 'AwaitingConfirmation'].includes(o.status));
    const historyOrders = allOrders.filter(o => ['Done', 'Cancelled'].includes(o.status));
    const [tab, setTab] = useState<'active' | 'history'>('active');

    return (
      <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 flex items-center justify-between">
          <h2 className="text-3xl font-black">{t.bookings}</h2>
          <div className={`p-1 rounded-2xl flex ${isDark ? 'bg-slate-900' : 'bg-gray-200'}`}>
             <button onClick={() => setTab('active')} className={`px-6 py-2 rounded-xl font-black text-sm transition-all ${tab === 'active' ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-500'}`}>{t.active}</button>
             <button onClick={() => setTab('history')} className={`px-6 py-2 rounded-xl font-black text-sm transition-all ${tab === 'history' ? 'bg-orange-500 text-white shadow-lg' : 'text-gray-500'}`}>{t.history}</button>
          </div>
        </header>
        
        <div className="px-8 space-y-4">
          {(tab === 'active' ? activeOrders : historyOrders).length === 0 ? (
             <div className="flex flex-col items-center justify-center py-20 opacity-50">
               <div className="w-20 h-20 bg-gray-200 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                 <Clock size={32} />
               </div>
               <p className="font-bold">{t.noOrders}</p>
             </div>
          ) : (
            (tab === 'active' ? activeOrders : historyOrders).map(order => (
              <div key={order.id} className={`p-6 rounded-[35px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
                        {getIcon(SERVICES.find(s => s.name === order.serviceName)?.icon || 'Construction')}
                     </div>
                     <div>
                       <h4 className="font-black text-lg">{order.serviceName}</h4>
                       <p className="text-gray-400 text-xs font-bold">{order.date}</p>
                     </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black ${
                      order.status === 'Active' ? 'bg-blue-100 text-blue-600' :
                      order.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' :
                      order.status === 'AwaitingConfirmation' ? 'bg-purple-100 text-purple-600' :
                      order.status === 'Done' ? 'bg-green-100 text-green-600' :
                      'bg-red-100 text-red-600'
                    }`}>{
                      order.status === 'Active' ? t.statusActive :
                      order.status === 'Pending' ? t.statusPending :
                      order.status === 'AwaitingConfirmation' ? (language === 'ar' ? 'بانتظار التأكيد' : language === 'fr' ? 'En attente' : 'Awaiting') :
                      order.status === 'Done' ? t.statusDone : t.statusCancelled
                    }</span>
                    {order.status === 'Done' && (
                      <div className="flex items-center gap-1 bg-green-500/10 text-green-600 px-2 py-1 rounded-lg text-[8px] font-black">
                        <ShieldCheck size={10} />
                        {t.warrantyBadge}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-50 dark:border-slate-800">
                   <p className="font-black text-lg">{order.cost} {t.currency}</p>
                   {order.status !== 'AwaitingConfirmation' && (
                     <button 
                       onClick={() => {
                         setActiveChatOrderId(order.id);
                         navigate(AppScreen.CHAT);
                       }}
                       className="bg-orange-500 text-white px-6 py-2 rounded-xl font-black text-sm active:scale-95 transition-all"
                     >
                       {t.messaging}
                     </button>
                   )}
                </div>
                {order.status === 'AwaitingConfirmation' && (
                  <div className="mt-4 flex flex-col gap-2">
                    <button 
                      onClick={() => {
                        updateOrderStatus(order.id, 'Done');
                        setLoyaltyPoints(p => p + 10);
                        alert(language === 'ar' ? 'تم تأكيد إتمام العمل بنجاح! كسبت 10 نقاط ولاء.' : language === 'fr' ? 'Travail confirmé avec succès ! Vous avez gagné 10 points de fidélité.' : 'Work confirmed successfully! You earned 10 loyalty points.');
                      }}
                      className="w-full bg-green-500 text-white py-3 rounded-xl font-black active:scale-95 transition-all"
                    >
                      {language === 'ar' ? 'تأكيد إتمام العمل' : language === 'fr' ? 'Confirmer l\'achèvement' : 'Confirm Completion'}
                    </button>
                    <button 
                      onClick={() => {
                        setActiveChatOrderId(order.id);
                        navigate(AppScreen.CHAT);
                      }}
                      className={`w-full py-3 rounded-xl font-black active:scale-95 transition-all ${isDark ? 'bg-slate-800 text-gray-300' : 'bg-gray-100 text-gray-600'}`}
                    >
                      {language === 'ar' ? 'يوجد مشكلة / مراسلة الدعم' : language === 'fr' ? 'Il y a un problème / Contacter le support' : 'There is a problem / Contact Support'}
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        <BottomNav active={screen} onChange={navigate} isDark={isDark} role="CUSTOMER" t={t} />
      </div>
    );
  };

  const CustomerOffers = () => (
    <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
      <header className="p-8 pt-12">
        <h2 className="text-3xl font-black">{t.offers} 🔥</h2>
        <p className="text-gray-400 font-bold mt-1">{t.exclusiveOffers}</p>
      </header>
      
      <div className="px-8 space-y-6">
         <div className="relative h-64 rounded-[40px] overflow-hidden shadow-2xl group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80" 
              className="w-full h-full object-cover transition-transform group-hover:scale-110" 
              alt="Offer" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 text-white">
               <span className="bg-orange-500 px-3 py-1 rounded-full text-xs font-black w-fit mb-2">{t.discount} 20%</span>
               <h3 className="text-2xl font-black mb-1">{t.paintingServices}</h3>
               <p className="opacity-80 font-bold text-sm">{t.paintingDesc}</p>
            </div>
         </div>

         <div className="relative h-64 rounded-[40px] overflow-hidden shadow-2xl group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80" 
              className="w-full h-full object-cover transition-transform group-hover:scale-110" 
              alt="Offer" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 text-white">
               <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-black w-fit mb-2">{t.limitedOffer}</span>
               <h3 className="text-2xl font-black mb-1">{t.electricalMaintenance}</h3>
               <p className="opacity-80 font-bold text-sm">{t.electricalDesc}</p>
            </div>
         </div>
      </div>
      <BottomNav active={screen} onChange={navigate} isDark={isDark} role="CUSTOMER" t={t} />
    </div>
  );

  const CustomerProfile = () => (
    <div className={`pb-28 min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
      <header className="p-8 pt-12 text-center relative">
        <button 
          onClick={() => setShowLangModal(true)}
          className={`absolute top-12 ${dir === 'rtl' ? 'left-8' : 'right-8'} p-3 rounded-2xl bg-gray-100 text-slate-800 dark:bg-slate-800 dark:text-white shadow-sm active:scale-90 transition-all z-10`}
        >
          <Globe size={20} />
        </button>
        <button 
          onClick={() => navigate(AppScreen.EDIT_PROFILE)}
          className={`absolute top-12 ${dir === 'rtl' ? 'right-8' : 'left-8'} p-3 rounded-2xl bg-gray-100 text-slate-800 dark:bg-slate-800 dark:text-white shadow-sm active:scale-90 transition-all z-10`}
        >
          <Pencil size={20} />
        </button>
        <img src={user?.photoURL || "https://api.dicebear.com/7.x/avataaars/svg?seed=Islam"} className="w-32 h-32 rounded-full border-4 border-orange-500 mx-auto mb-6 bg-white object-cover" alt="Avatar" />
        <h2 className="text-3xl font-black">{user?.name || t.customerName}</h2>
        <p className="text-gray-400 font-bold">{user?.city || t.customerTitle}</p>
      </header>
      <div className="px-8 space-y-4">
        {/* Loyalty Points Card */}
        <div className={`p-6 rounded-[32px] border mb-6 relative overflow-hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
          <div className={`absolute top-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} p-4 opacity-10 rotate-12`}>
            <Trophy size={80} className="text-orange-500" />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-orange-500 rounded-2xl text-white shadow-lg shadow-orange-500/20">
              <Gift size={24} />
            </div>
            <div>
              <h4 className="text-xl font-black">{t.loyaltyPoints}</h4>
              <p className="text-xs font-bold text-gray-400">{t.loyaltyDesc}</p>
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-orange-500">{loyaltyPoints}</span>
            <span className="text-sm font-bold text-gray-400 mb-1">{t.currency}</span>
          </div>
        </div>

        {[
          { label: t.wallet, screen: AppScreen.WALLET, icon: Wallet },
          { label: t.settings, screen: AppScreen.SETTINGS, icon: LayoutDashboard },
          { label: t.coupons, screen: AppScreen.COUPONS, icon: Ticket },
          { label: t.inviteFriend, screen: AppScreen.REFERRAL, icon: Users }
        ].map((item, idx) => (
          <button 
            key={idx} 
            onClick={() => navigate(item.screen)}
            className={`w-full flex items-center justify-between p-6 rounded-3xl border transition-all hover:scale-[1.02] active:scale-95 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'
            }`}
          >
            <div className="flex items-center gap-4">
               {item.icon && <item.icon size={20} className="text-orange-500" />}
               <span className="font-black">{item.label}</span>
            </div>
            <ChevronRight size={18} className={`text-gray-300 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </button>
        ))}
        <button onClick={() => { signOut(auth); navigate(AppScreen.AUTH); }} className="w-full bg-red-500/10 text-red-500 py-6 rounded-3xl font-black mt-6 active:scale-95 transition-all">{t.logout}</button>
      </div>
      <BottomNav active={screen} onChange={navigate} isDark={isDark} role="CUSTOMER" t={t} />
    </div>
  );

  // --- Booking & Chat Screen Implementations ---

  const PaymentFormScreen = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [cardData, setCardData] = useState({ name: '', number: '', expiry: '', cvv: '' });
    const [receipt, setReceipt] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleComplete = () => {
      setIsProcessing(true);
      setTimeout(() => {
        setIsProcessing(false);
        if (paymentContext?.type === 'subscription') {
          navigate(AppScreen.WORKER_DASHBOARD);
        } else if (paymentContext?.type === 'wallet') {
          navigate(AppScreen.WALLET);
        } else {
          navigate(AppScreen.HISTORY);
        }
      }, 2000);
    };

    const copyToClipboard = (text: string) => {
      navigator.clipboard.writeText(text);
      alert(t.ripCopied);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => setReceipt(reader.result as string);
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className={`min-h-screen transition-colors p-8 flex flex-col ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="flex items-center gap-4 mb-10">
          <button onClick={() => window.history.back()} className={`p-3 rounded-2xl ${isDark ? 'bg-slate-900' : 'bg-white shadow-sm'}`}>
            <ArrowRight size={24} className={dir === 'rtl' ? '' : 'rotate-180'} />
          </button>
          <h2 className="text-2xl font-black">{t.paymentDetails}</h2>
        </header>

        <div className="flex-1">
          <div className={`p-8 rounded-[40px] border mb-8 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
            <div className="flex items-center gap-4 mb-8">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                paymentMethod === 'baridimob' ? 'bg-green-500/10 text-green-600' : 
                paymentMethod === 'edahabia' ? 'bg-yellow-500/10 text-yellow-600' : 'bg-blue-500/10 text-blue-600'
              }`}>
                {paymentMethod === 'baridimob' ? <Smartphone size={24} /> : <CreditCard size={24} />}
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.paymentMethod}</p>
                <p className="font-black text-lg">
                  {paymentMethod === 'baridimob' ? t.baridimob : paymentMethod === 'edahabia' ? t.edahabia : t.cib}
                </p>
              </div>
            </div>

            {paymentMethod === 'baridimob' ? (
              <div className="space-y-6">
                <div className={`p-6 rounded-3xl border-2 border-dashed ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-200'}`}>
                  <p className="text-xs font-bold text-gray-400 mb-2">{t.ripNumber}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-black text-lg tracking-wider">00799999000123456789</span>
                    <button onClick={() => copyToClipboard('00799999000123456789')} className="text-blue-600 p-2 hover:bg-blue-50 rounded-xl transition-colors">
                      <Copy size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-black text-sm">{t.uploadReceipt}</p>
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className={`w-full aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all ${
                      receipt ? 'border-green-500 bg-green-500/5' : (isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-200')
                    }`}
                  >
                    {receipt ? (
                      <img src={receipt} className="w-full h-full object-cover rounded-[22px]" alt="Receipt" />
                    ) : (
                      <>
                        <ImageIcon className="text-gray-300" size={40} />
                        <span className="text-xs font-bold text-gray-400">{t.uploadReceipt}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <InputField 
                  icon={User} 
                  placeholder={t.cardName} 
                  isDark={isDark} 
                  value={cardData.name} 
                  onChange={(e: any) => setCardData({...cardData, name: e.target.value})} 
                />
                <InputField 
                  icon={CreditCard} 
                  placeholder={t.cardNumber} 
                  isDark={isDark} 
                  value={cardData.number} 
                  onChange={(e: any) => setCardData({...cardData, number: e.target.value})} 
                />
                <div className="grid grid-cols-2 gap-4">
                  <InputField 
                    icon={Calendar} 
                    placeholder={t.expiryDate} 
                    isDark={isDark} 
                    value={cardData.expiry} 
                    onChange={(e: any) => setCardData({...cardData, expiry: e.target.value})} 
                  />
                  <InputField 
                    icon={Lock} 
                    placeholder={t.cvv} 
                    isDark={isDark} 
                    value={cardData.cvv} 
                    onChange={(e: any) => setCardData({...cardData, cvv: e.target.value})} 
                  />
                </div>
              </div>
            )}
          </div>

          <div className={`p-6 rounded-[32px] border flex justify-between items-center ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
            <span className="font-bold text-gray-400">{t.totalAmount}</span>
            <span className="text-2xl font-black text-orange-500">{paymentContext?.amount || 0} {t.currency}</span>
          </div>
        </div>

        <div className="mt-8">
          <button 
            onClick={handleComplete}
            disabled={isProcessing}
            className={`w-full py-6 rounded-[32px] font-black text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 bg-orange-500 text-white shadow-orange-500/30`}
          >
            {isProcessing ? <Clock className="animate-spin" size={24} /> : <Check size={24} />}
            {t.confirmAndComplete}
          </button>
        </div>
      </div>
    );
  };

  const WorkerSubscriptionScreen = () => {
    const [selectedMethod, setSelectedMethod] = useState<'edahabia' | 'cib' | 'baridimob'>('edahabia');
    const [isProcessing, setIsProcessing] = useState(false);

    const handleActivate = () => {
      setPaymentMethod(selectedMethod);
      setPaymentContext({ type: 'subscription', amount: 500 });
      navigate(AppScreen.PAYMENT_FORM);
    };

    const methods = [
      { id: 'edahabia', name: t.edahabia, icon: CreditCard, color: 'text-yellow-600', bg: 'bg-yellow-500/10' },
      { id: 'cib', name: t.cib, icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-500/10' },
      { id: 'baridimob', name: t.baridimob, icon: Smartphone, color: 'text-green-600', bg: 'bg-green-500/10' },
    ];

    return (
      <div className={`min-h-screen transition-colors p-8 flex flex-col ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <div className="mt-12 mb-10 text-center">
          <div className="w-20 h-20 bg-blue-600 text-white rounded-[28px] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
            <Zap size={40} />
          </div>
          <h2 className="text-3xl font-black mb-4">{t.monthlySubscription}</h2>
          <p className={`font-bold leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {t.subscriptionMessage}
          </p>
        </div>

        <div className="space-y-4 mb-10">
          <h4 className="font-black px-2">{t.paymentMethod}</h4>
          {methods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id as any)}
              className={`w-full p-5 rounded-[28px] border-2 flex items-center justify-between transition-all ${
                selectedMethod === method.id 
                  ? 'border-blue-600 bg-blue-600/5' 
                  : (isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100')
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${method.bg} ${method.color}`}>
                  <method.icon size={24} />
                </div>
                <span className="font-black text-lg">{method.name}</span>
              </div>
              {selectedMethod === method.id && (
                <div className="bg-blue-600 text-white p-1 rounded-full">
                  <Check size={16} />
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <button 
            onClick={handleActivate}
            disabled={isProcessing}
            className={`w-full py-6 rounded-[32px] font-black text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 bg-blue-600 text-white shadow-blue-600/30`}
          >
            {isProcessing ? <Clock className="animate-spin" size={24} /> : <Zap size={24} />}
            {t.payAndActivate}
          </button>
        </div>
      </div>
    );
  };

  const WalletScreen = () => {
    const [amount, setAmount] = useState('');
    const [selectedMethod, setSelectedMethod] = useState<'edahabia' | 'cib' | 'baridimob'>('edahabia');
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleRecharge = () => {
      if (!amount) return;
      setPaymentMethod(selectedMethod);
      setPaymentContext({ type: 'wallet', amount: parseInt(amount) });
      navigate(AppScreen.PAYMENT_FORM);
    };

    const methods = [
      { id: 'edahabia', name: t.edahabia, icon: CreditCard, color: 'text-yellow-600', bg: 'bg-yellow-500/10' },
      { id: 'cib', name: t.cib, icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-500/10' },
      { id: 'baridimob', name: t.baridimob, icon: Smartphone, color: 'text-green-600', bg: 'bg-green-500/10' },
    ];

    return (
      <div className={`min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 flex items-center gap-4">
          <button onClick={() => navigate(AppScreen.PROFILE)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <h2 className="text-2xl font-black">{t.wallet}</h2>
        </header>

        <div className="px-8 space-y-8 pb-12">
          {/* Balance Card */}
          <div className="bg-orange-500 rounded-[40px] p-8 text-white shadow-2xl shadow-orange-500/30 relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-black/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <p className="font-bold opacity-80 mb-2">{t.currentBalance}</p>
              <h3 className="text-4xl font-black">5,000 {t.currency}</h3>
            </div>
          </div>

          {/* Recharge Section */}
          <div className="space-y-4">
            <h4 className="font-black px-2">{t.rechargeAmount}</h4>
            <div className={`flex items-center gap-4 p-6 rounded-[32px] border-2 transition-all focus-within:border-orange-500 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'
            }`}>
              <Banknote className="text-orange-500" size={24} />
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="bg-transparent outline-none flex-1 font-black text-2xl placeholder:text-gray-400"
              />
              <span className="font-black text-gray-400">{t.currency}</span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
            <h4 className="font-black px-2">{t.paymentMethod}</h4>
            {methods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id as any)}
                className={`w-full p-5 rounded-[28px] border-2 flex items-center justify-between transition-all ${
                  selectedMethod === method.id 
                    ? 'border-orange-500 bg-orange-500/5' 
                    : (isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100')
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${method.bg} ${method.color}`}>
                    <method.icon size={24} />
                  </div>
                  <span className="font-black text-lg">{method.name}</span>
                </div>
                {selectedMethod === method.id && (
                  <div className="bg-orange-500 text-white p-1 rounded-full">
                    <Check size={16} />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Success Message */}
          {showSuccess && (
            <div className="bg-green-500 text-white p-6 rounded-[32px] flex items-center gap-4 animate-in zoom-in duration-300">
              <CheckCircle2 size={32} />
              <p className="font-black">{t.rechargeSuccess}</p>
            </div>
          )}

          <button 
            onClick={handleRecharge}
            disabled={isProcessing || !amount}
            className={`w-full py-6 rounded-[32px] font-black text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
              isProcessing || !amount 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-orange-500 text-white shadow-orange-500/30'
            }`}
          >
            {isProcessing ? <Clock className="animate-spin" size={24} /> : <Zap size={24} />}
            {t.confirmRecharge}
          </button>
        </div>
      </div>
    );
  };

  const SettingsScreen = () => {
    const [gpsEnabled, setGpsEnabled] = useState(true);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    return (
      <div className={`min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 flex items-center gap-4">
          <button onClick={() => navigate(AppScreen.PROFILE)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <h2 className="text-2xl font-black">{t.settings}</h2>
        </header>

        <div className="px-8 space-y-8 pb-12">
          {/* App Preferences */}
          <section className="space-y-4">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest px-2">{t.appPreferences}</h3>
            <div className={`p-4 rounded-[32px] border space-y-2 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
              <button 
                onClick={() => setShowLangModal(true)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-2xl transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl"><Globe size={20} /></div>
                  <span className="font-black">{t.language}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-400">{language === 'ar' ? 'العربية' : language === 'en' ? 'English' : 'Français'}</span>
                  <ChevronRight size={18} className={`text-gray-300 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                </div>
              </button>
              
              <div className="w-full flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-purple-500/10 text-purple-500 rounded-xl">{isDark ? <Moon size={20} /> : <Sun size={20} />}</div>
                  <span className="font-black">{isDark ? 'الوضع الليلي' : 'الوضع النهاري'}</span>
                </div>
                <button 
                  onClick={toggleDark}
                  className={`w-14 h-8 rounded-full relative transition-all ${isDark ? 'bg-orange-500' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all ${dir === 'rtl' ? (isDark ? 'right-1' : 'right-7') : (isDark ? 'left-7' : 'left-1')}`}></div>
                </button>
              </div>
            </div>
          </section>

          {/* Data Settings */}
          <section className="space-y-4">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest px-2">{t.dataSettings}</h3>
            <div className={`p-4 rounded-[32px] border space-y-2 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
              <div className="w-full flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-blue-500/10 text-blue-500 rounded-xl"><MapPin size={20} /></div>
                  <span className="font-black">{t.gpsToggle}</span>
                </div>
                <button 
                  onClick={() => setGpsEnabled(!gpsEnabled)}
                  className={`w-14 h-8 rounded-full relative transition-all ${gpsEnabled ? 'bg-orange-500' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all ${dir === 'rtl' ? (gpsEnabled ? 'right-1' : 'right-7') : (gpsEnabled ? 'left-7' : 'left-1')}`}></div>
                </button>
              </div>

              <div className="w-full flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-green-500/10 text-green-500 rounded-xl"><Zap size={20} /></div>
                  <span className="font-black">{t.notificationsToggle}</span>
                </div>
                <button 
                  onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                  className={`w-14 h-8 rounded-full relative transition-all ${notificationsEnabled ? 'bg-orange-500' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all ${dir === 'rtl' ? (notificationsEnabled ? 'right-1' : 'right-7') : (notificationsEnabled ? 'left-7' : 'left-1')}`}></div>
                </button>
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="space-y-4">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest px-2">{t.security}</h3>
            <div className={`p-4 rounded-[32px] border space-y-2 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
              <button 
                onClick={() => navigate(AppScreen.RESET_PASSWORD)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-2xl transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-red-500/10 text-red-500 rounded-xl"><Lock size={20} /></div>
                  <span className="font-black">{t.changePassword}</span>
                </div>
                <ChevronRight size={18} className={`text-gray-300 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </section>

          {/* General */}
          <section className="space-y-4">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest px-2">{t.general}</h3>
            <div className={`p-4 rounded-[32px] border space-y-2 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}>
              <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-2xl transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-500/10 text-gray-500 rounded-xl"><Info size={20} /></div>
                  <span className="font-black">{t.privacyPolicy}</span>
                </div>
                <ChevronRight size={18} className={`text-gray-300 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </button>
              
              <button className="w-full flex items-center justify-between p-4 hover:bg-red-500/5 rounded-2xl transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-red-500/10 text-red-500 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-all"><Trash2 size={20} /></div>
                  <span className="font-black text-red-500">{t.deleteAccount}</span>
                </div>
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  };

  const BookingFlow = () => {
    const [date, setDate] = useState('2024-05-25');
    const [time, setTime] = useState('10:00');
    const [loc, setLoc] = useState('حي 1200 مسكن، الشراقة');
    const [description, setDescription] = useState('');
    const [images, setImages] = useState<string[]>([]);
    const [measurement, setMeasurement] = useState('');

    const handleConfirm = () => {
      if (selectedService) {
        navigate(AppScreen.PAYMENT);
      }
    };

    const getMeasurementLabel = () => {
      if (!selectedService) return t.quantity;
      if (selectedService.name === 'بناء الجدران' || selectedService.name === 'الدهان' || selectedService.id === '1' || selectedService.id === '3') {
        return t.sqm;
      }
      if (selectedService.name === 'الكهرباء' || selectedService.name === 'السباكة' || selectedService.id === '4' || selectedService.id === '2') {
        return t.pointsCount;
      }
      return t.quantity;
    };

    return (
      <div className={`min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 flex items-center gap-4">
          <button onClick={() => navigate(AppScreen.MAP_VIEW)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <h2 className="text-2xl font-black">{t.bookNow}</h2>
        </header>
        <div className="px-8 space-y-6 pb-12">
          <div className={`p-6 rounded-[35px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <h3 className="font-black text-xl mb-4">{t.serviceDetails}</h3>
            <div className="flex items-center gap-4 mb-4">
               <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${selectedService?.color}20`, color: selectedService?.color }}>
                  {selectedService && getIcon(selectedService.icon)}
               </div>
               <div><p className="font-black">{selectedService ? t.services[selectedService.id] : ''}</p><p className="text-xs text-gray-400">{t.with} {selectedWorker?.name || t.specialist}</p></div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-black px-2">{t.dateTime}</h4>
            <div className="grid grid-cols-2 gap-4">
              <InputField icon={Calendar} type="date" value={date} onChange={(e: any) => setDate(e.target.value)} isDark={isDark} />
              <InputField icon={Clock} type="time" value={time} onChange={(e: any) => setTime(e.target.value)} isDark={isDark} />
            </div>
            <h4 className="font-black px-2">{t.workAddress}</h4>
            <InputField icon={MapPin} value={loc} onChange={(e: any) => setLoc(e.target.value)} isDark={isDark} />
          </div>

          {/* New Card for Description and Photos */}
          <div className={`p-6 rounded-[35px] border space-y-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <h4 className="font-black">{t.problemDescription}</h4>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.problemDescription}
              className={`w-full p-4 rounded-2xl border-2 outline-none font-bold text-sm h-32 resize-none transition-all focus:border-orange-500 ${
                isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-gray-50 border-gray-100 text-gray-900'
              }`}
            />
            
            <h4 className="font-black mt-4">{t.uploadPhotos}</h4>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <div key={idx} className="relative min-w-[100px] h-[100px] rounded-2xl overflow-hidden border-2 border-orange-500/20">
                  <img src={img} className="w-full h-full object-cover" alt="Request" />
                  <button onClick={() => setImages(images.filter((_, i) => i !== idx))} className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full"><XCircle size={14} /></button>
                </div>
              ))}
              <button 
                onClick={() => setImages([...images, `https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=400&q=80`])}
                className={`min-w-[100px] h-[100px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all hover:bg-orange-500/5 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-gray-50 border-gray-200'
                }`}
              >
                <Camera className="text-gray-400" size={24} />
              </button>
            </div>
          </div>

          {/* Quantity / Area Section */}
          <div className={`p-6 rounded-[35px] border space-y-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <h4 className="font-black">{t.quantityArea}</h4>
            <div className="flex items-center gap-4">
              <input 
                type="number" 
                value={measurement}
                onChange={(e) => setMeasurement(e.target.value)}
                placeholder="0"
                className={`flex-1 p-4 rounded-2xl border-2 outline-none font-black text-xl text-center ${
                  isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-gray-50 border-gray-100 text-gray-900'
                }`}
              />
              <span className="font-black text-orange-500 bg-orange-500/10 px-6 py-4 rounded-2xl">{getMeasurementLabel()}</span>
            </div>
          </div>

          <div className={`p-6 rounded-[35px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
            <div className="flex justify-between mb-2 font-black"><span>{t.estimatedPrice}</span><span>2,500 {t.currency}</span></div>
            <div className="flex justify-between mb-2 font-black"><span>{t.inspectionFee}</span><span>1,500 {t.currency}</span></div>
            <div className="flex justify-between mt-4 pt-4 border-t border-gray-100 dark:border-slate-800 font-black text-xl"><span>{t.total}</span><span className="text-orange-500">4,000 {t.currency}</span></div>
          </div>

          <button onClick={handleConfirm} className="w-full bg-orange-500 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-orange-500/30 active:scale-95 transition-all">{t.bookNow}</button>
        </div>
      </div>
    );
  };

  const PaymentScreen = () => {
    const [selectedMethod, setSelectedMethod] = useState<'wallet' | 'edahabia' | 'cib' | 'baridimob'>('wallet');
    const [isProcessing, setIsProcessing] = useState(false);
    const [receiptUploaded, setReceiptUploaded] = useState(false);

    const handlePayment = () => {
      if (selectedMethod === 'wallet') {
        setIsProcessing(true);
        setTimeout(() => {
          if (selectedService) {
            addNewOrder(selectedService, '2024-05-25 10:00', 'حي 1200 مسكن، الشراقة', selectedWorker?.name);
          }
          setIsProcessing(false);
          navigate(AppScreen.ORDER_SUCCESS);
        }, 2000);
      } else {
        setPaymentMethod(selectedMethod as any);
        setPaymentContext({ type: 'booking', amount: 4000 });
        navigate(AppScreen.PAYMENT_FORM);
      }
    };

    const methods = [
      { id: 'wallet', name: t.wallet, icon: Wallet, color: 'text-orange-500', bg: 'bg-orange-500/10' },
      { id: 'edahabia', name: t.edahabia, icon: CreditCard, color: 'text-yellow-600', bg: 'bg-yellow-500/10' },
      { id: 'cib', name: t.cib, icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-500/10' },
      { id: 'baridimob', name: t.baridimob, icon: Smartphone, color: 'text-green-600', bg: 'bg-green-500/10' },
    ];

    return (
      <div className={`min-h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'}`} dir={dir}>
        <header className="p-8 pt-12 flex items-center gap-4">
          <button onClick={() => navigate(AppScreen.BOOKING_FLOW)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white shadow-sm'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <h2 className="text-2xl font-black">{t.paymentTitle}</h2>
        </header>

        <div className="px-8 space-y-6">
          <div className={`p-6 rounded-[35px] border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
             <div className="flex justify-between items-center mb-2">
                <span className="font-bold opacity-60">{t.totalAmount}</span>
                <span className="text-2xl font-black text-orange-500">4,000 {t.currency}</span>
             </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-black px-2 mb-2">{t.paymentMethod}</h4>
            {methods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id as any)}
                className={`w-full p-5 rounded-[28px] border-2 flex items-center justify-between transition-all ${
                  selectedMethod === method.id 
                    ? 'border-orange-500 bg-orange-500/5' 
                    : (isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100')
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${method.bg} ${method.color}`}>
                    <method.icon size={24} />
                  </div>
                  <span className="font-black text-lg">{method.name}</span>
                </div>
                {selectedMethod === method.id && (
                  <div className="bg-orange-500 text-white p-1 rounded-full">
                    <Check size={16} />
                  </div>
                )}
              </button>
            ))}
          </div>

          {selectedMethod === 'baridimob' && (
            <div className={`p-6 rounded-[35px] border-2 border-dashed animate-in fade-in slide-in-from-top-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-green-50/50 border-green-200'}`}>
              <div className="flex items-center gap-3 mb-4 text-green-600">
                <Info size={20} />
                <span className="font-black">{t.ripLabel}</span>
              </div>
              <div className={`p-4 rounded-2xl font-mono font-black text-center text-lg mb-4 select-all ${isDark ? 'bg-slate-950' : 'bg-white border'}`}>
                00799999000012345678 99
              </div>
              <button 
                onClick={() => setReceiptUploaded(true)}
                className={`w-full py-4 rounded-2xl font-black flex items-center justify-center gap-2 transition-all ${
                  receiptUploaded 
                    ? 'bg-green-500 text-white' 
                    : (isDark ? 'bg-slate-800 text-gray-400' : 'bg-white border-2 border-gray-200 text-gray-600')
                }`}
              >
                {receiptUploaded ? <CheckCircle2 size={20} /> : <Receipt size={20} />}
                {receiptUploaded ? t.receiptUploaded : t.uploadReceipt}
              </button>
            </div>
          )}

          <div className="pt-4">
            <button 
              onClick={handlePayment}
              disabled={isProcessing || (selectedMethod === 'baridimob' && !receiptUploaded)}
              className={`w-full py-6 rounded-3xl font-black text-xl text-white shadow-xl transition-all flex items-center justify-center gap-3 ${
                isProcessing || (selectedMethod === 'baridimob' && !receiptUploaded)
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-orange-500 shadow-orange-500/30 active:scale-95'
              }`}
            >
              {isProcessing ? <Clock className="animate-spin" size={24} /> : <Zap size={24} fill="white" />}
              {isProcessing ? t.processing : t.confirmPayment}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const OrderSuccess = () => (
    <div className={`h-screen flex flex-col items-center justify-center p-10 text-center transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white'}`} dir={dir}>
       <div className="w-32 h-32 bg-green-500/10 rounded-full flex items-center justify-center mb-8 shadow-2xl">
          <CheckCircle2 size={64} className="text-green-500" />
       </div>
       <h2 className="text-4xl font-black mb-4">{t.orderSuccess}</h2>
       <p className="text-gray-400 font-bold mb-12">{t.orderSuccessDesc}</p>
       <div className="w-full space-y-4">
          <button onClick={() => navigate(AppScreen.HISTORY)} className="w-full bg-orange-500 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-orange-500/20 active:scale-95 transition-all">{t.trackOrder}</button>
          <button onClick={() => navigate(AppScreen.HOME)} className="w-full font-black text-gray-400 py-4">{t.backToHome}</button>
       </div>
    </div>
  );

  const ChatScreen = () => {
    const [generalMessages, setGeneralMessages] = useState<Message[]>([
      { id: '1', sender: 'bot', text: t.supportWelcome, timestamp: new Date() }
    ]);
    const [input, setInput] = useState(initialChatMessage);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      return () => setInitialChatMessage('');
    }, []);

    const activeOrder = activeChatOrderId ? allOrders.find(o => o.id === activeChatOrderId) : null;
    const messages = activeOrder?.messages || generalMessages;

    useEffect(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    const handleSend = async () => {
      if (!input.trim()) return;
      
      const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input, timestamp: new Date() };
      
      if (activeChatOrderId) {
        // Update order messages
        setAllOrders(prev => prev.map(order => {
          if (order.id === activeChatOrderId) {
            const currentMsgs = order.messages || [
              { id: 'welcome', sender: 'bot', text: `${t.supportOrderWelcome} ${t.services[order.id] || order.serviceName}؟`, timestamp: new Date() }
            ];
            return { ...order, messages: [...currentMsgs, userMsg] };
          }
          return order;
        }));
      } else {
        setGeneralMessages(prev => [...prev, userMsg]);
      }
      
      setInput('');
      setIsLoading(true);

      // Simple auto-reply
      setTimeout(() => {
        const botMsg: Message = { 
          id: (Date.now() + 1).toString(), 
          sender: 'bot', 
          text: activeChatOrderId 
            ? t.supportOrderReply 
            : t.supportGeneralReply, 
          timestamp: new Date() 
        };
        
        if (activeChatOrderId) {
          setAllOrders(prev => prev.map(order => {
            if (order.id === activeChatOrderId) {
              return { ...order, messages: [...(order.messages || []), botMsg] };
            }
            return order;
          }));
        } else {
          setGeneralMessages(prev => [...prev, botMsg]);
        }
        setIsLoading(false);
      }, 1000);
    };

    const currentMessages = activeChatOrderId && activeOrder && (!activeOrder.messages || activeOrder.messages.length === 0)
      ? [{ id: 'welcome', sender: 'bot', text: `${t.supportOrderWelcome} ${t.services[activeOrder.id] || activeOrder.serviceName}؟`, timestamp: new Date() }]
      : messages;

    return (
      <div className={`flex flex-col h-screen transition-colors ${isDark ? 'bg-slate-950 text-white' : 'bg-white'}`} dir={dir}>
        <header className={`p-6 flex items-center gap-4 border-b ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
          <button onClick={() => navigate(activeChatOrderId ? AppScreen.HISTORY : AppScreen.HOME)} className={`p-2 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}><ArrowRight className={dir === 'rtl' ? '' : 'rotate-180'} /></button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white"><Zap size={20} fill="white" /></div>
            <div>
              <h2 className="text-lg font-black leading-none">{t.supportTeam}</h2>
              {activeChatOrderId && activeOrder && (
                <p className="text-[10px] text-orange-500 font-bold mt-1">{t.regardingOrder}: {t.services[activeOrder.id] || activeOrder.serviceName}</p>
              )}
            </div>
          </div>
        </header>
        
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
          {currentMessages.map(m => (
            <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[80%] p-4 rounded-3xl font-bold shadow-sm ${
                m.sender === 'user' 
                ? (isDark ? 'bg-orange-600 text-white' : 'bg-orange-500 text-white') 
                : (isDark ? 'bg-slate-800 text-white' : 'bg-gray-100 text-gray-800')
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-end">
              <div className={`p-4 rounded-3xl font-bold ${isDark ? 'bg-slate-800 text-white' : 'bg-gray-100 text-gray-800'}`}>
                <Clock className="animate-spin inline mr-2" size={16} /> {t.typing}
              </div>
            </div>
          )}
        </div>

        <div className={`p-6 border-t ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
          <div className="flex gap-3">
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder={t.writeMessage}
              className={`flex-1 p-4 rounded-2xl outline-none font-bold ${isDark ? 'bg-slate-800' : 'bg-gray-50'}`}
            />
            <button className={`p-4 rounded-2xl transition-all ${isDark ? 'bg-slate-800 text-gray-400' : 'bg-gray-100 text-gray-400'}`}>
              <Mic size={24} />
            </button>
            <button onClick={handleSend} className="bg-orange-500 text-white p-4 rounded-2xl active:scale-90 transition-all"><Send size={24} className={dir === 'rtl' ? 'rotate-180' : ''} /></button>
          </div>
        </div>
      </div>
    );
  };

  // --- Main Render Logic ---

  if (authLoading) {
    return (
      <main dir={dir} className={`max-w-md mx-auto h-screen relative shadow-2xl flex items-center justify-center ${
        isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'
      }`}>
        <div className="flex flex-col items-center gap-4">
          <Clock className="animate-spin text-orange-500" size={48} />
          <p className="font-bold text-gray-400">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main dir={dir} className={`max-w-md mx-auto h-screen relative shadow-2xl overflow-x-hidden overflow-y-auto transition-all ${
      isDark ? 'bg-slate-950 text-white' : 'bg-gray-50 text-gray-900'
    }`}>
      {db._isMock && (
        <div className="sticky top-0 left-0 right-0 z-[100] bg-yellow-500 text-black text-[10px] font-black py-1 px-4 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-2">
            <AlertTriangle size={12} />
            <span>DEMO MODE: Local Storage Only</span>
          </div>
          <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="underline">Reset</button>
        </div>
      )}
      {showLangModal && <LanguageModal />}
      
      {screen === AppScreen.ONBOARDING && <OnboardingScreen />}
      {screen === AppScreen.ROLE_SELECTION && <RoleSelectionScreen />}
      {screen === AppScreen.AUTH && <AuthScreen />}
      {screen === AppScreen.REGISTER_CUSTOMER && <RegisterCustomerScreen />}
      {screen === AppScreen.REGISTER_WORKER && <RegisterWorkerScreen />}
      
      {screen === AppScreen.HOME && <CustomerHome />}
      {screen === AppScreen.MAP_VIEW && <MapViewScreen />}
      {screen === AppScreen.HISTORY && <CustomerHistory />}
      {screen === AppScreen.OFFERS && <CustomerOffers />}
      {screen === AppScreen.PROFILE && <CustomerProfile />}
      
      {/* Shared Screens */}
      {screen === AppScreen.EDIT_PROFILE && <EditProfileScreen />}
      {screen === AppScreen.ADDRESSES && <AddressesScreen />}
      {screen === AppScreen.COUPONS && <CouponsScreen />}
      {screen === AppScreen.REFERRAL && <ReferralScreen />}
      {screen === AppScreen.SETTINGS && <SettingsScreen />}
      {screen === AppScreen.WALLET && <WalletScreen />}
      {screen === AppScreen.RESET_PASSWORD && <ResetPasswordScreen />}
      {screen === AppScreen.PAYMENT_FORM && <PaymentFormScreen />}
      {screen === AppScreen.WORKER_SUBSCRIPTION && <WorkerSubscriptionScreen />}

      {screen === AppScreen.WORKER_DASHBOARD && <WorkerDashboard />}
      {screen === AppScreen.WORKER_BOOKINGS && <WorkerBookings />}
      {screen === AppScreen.WORKER_STATS && <WorkerStats />}
      {screen === AppScreen.WORKER_PORTFOLIO && <WorkerPortfolio />}

      {screen === AppScreen.BOOKING_FLOW && <BookingFlow />}
      {screen === AppScreen.PAYMENT && <PaymentScreen />}
      {screen === AppScreen.ORDER_SUCCESS && <OrderSuccess />}
      {screen === AppScreen.CHAT && <ChatScreen />}

      {![AppScreen.ONBOARDING, AppScreen.ROLE_SELECTION, AppScreen.AUTH, AppScreen.REGISTER_CUSTOMER, AppScreen.REGISTER_WORKER, AppScreen.CHAT, AppScreen.ORDER_SUCCESS, AppScreen.MAP_VIEW, AppScreen.PAYMENT].includes(screen) && (
        <button 
          onClick={() => {
            setActiveChatOrderId(null);
            navigate(AppScreen.CHAT);
          }} 
          className={`fixed bottom-28 ${dir === 'rtl' ? 'left-8' : 'right-8'} w-16 h-16 bg-orange-500 rounded-[28px] flex items-center justify-center text-white shadow-2xl z-50 p-4 transition-transform hover:scale-110 active:scale-95`}
        >
          <Zap size={32} fill="white" />
        </button>
      )}
    </main>
  );
}
