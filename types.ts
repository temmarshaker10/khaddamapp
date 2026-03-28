
export enum AppScreen {
  ONBOARDING = 'ONBOARDING',
  ROLE_SELECTION = 'ROLE_SELECTION',
  AUTH = 'AUTH',
  REGISTER_CUSTOMER = 'REGISTER_CUSTOMER',
  REGISTER_WORKER = 'REGISTER_WORKER',
  
  // Customer Screens
  HOME = 'HOME',
  SERVICE_LIST = 'SERVICE_LIST',
  MAP_VIEW = 'MAP_VIEW',
  BOOKING_FLOW = 'BOOKING_FLOW',
  PAYMENT = 'PAYMENT',
  ORDER_SUCCESS = 'ORDER_SUCCESS',
  OFFERS = 'OFFERS',
  HISTORY = 'HISTORY',
  
  // Worker Screens
  WORKER_DASHBOARD = 'WORKER_DASHBOARD',
  WORKER_BOOKINGS = 'WORKER_BOOKINGS',
  WORKER_STATS = 'WORKER_STATS',
  WORKER_PORTFOLIO = 'WORKER_PORTFOLIO',

  // Shared
  PROFILE = 'PROFILE',
  EDIT_PROFILE = 'EDIT_PROFILE',
  COUPONS = 'COUPONS',
  REFERRAL = 'REFERRAL',
  ADDRESSES = 'ADDRESSES',
  CHAT = 'CHAT',
  SETTINGS = 'SETTINGS',
  WALLET = 'WALLET',
  WORKER_SUBSCRIPTION = 'WORKER_SUBSCRIPTION',
  PAYMENT_FORM = 'PAYMENT_FORM',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  RESET_PASSWORD = 'RESET_PASSWORD'
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Order {
  id: string;
  serviceName: string;
  date: string;
  status: 'Active' | 'Cancelled' | 'Done' | 'Pending' | 'AwaitingConfirmation';
  cost: number;
  customerName?: string;
  location?: string;
  messages?: Message[];
}

export interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface Review {
  id: string;
  workerId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}
