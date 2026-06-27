// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface AppUser {
  $id: string;
  name: string;
  email: string;
  prefs: {
    role?: string;
    phone?: string;
    avatar?: string;
  };
}

// ─── Database Models ──────────────────────────────────────────────────────────

export interface Service {
  $id: string;
  name: string;
  duration: string;
  price: number;
  description: string;
  image?: string;
  status: 'active' | 'inactive';
  category?: string;
  $createdAt: string;
}

export interface Booking {
  $id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  notes?: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  $createdAt: string;
}

export interface Message {
  $id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read';
  $createdAt: string;
}

export interface CustomerUser {
  $id: string;
  userId: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin';
  $createdAt: string;
}

// ─── Utility ─────────────────────────────────────────────────────────────────

export type BookingStatus = Booking['status'];
export type ServiceStatus = Service['status'];
export type MessageStatus = Message['status'];
