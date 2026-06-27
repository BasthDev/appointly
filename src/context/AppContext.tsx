import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { databases, DB_ID, COLLECTIONS, ID, Query } from '../lib/appwrite';
import type { Service, Booking, Message, CustomerUser } from '../types';
import { useAuth } from './AuthContext';
import { TIME_SLOTS } from '../lib/appwrite';

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppContextType {
  services: Service[];
  bookings: Booking[];
  messages: Message[];
  customers: CustomerUser[];
  dataLoading: boolean;

  fetchServices: () => Promise<void>;
  fetchBookings: () => Promise<void>;
  fetchMessages: () => Promise<void>;
  fetchCustomers: () => Promise<void>;

  createBooking: (data: Omit<Booking, '$id' | '$createdAt'>) => Promise<void>;
  updateBookingStatus: (id: string, status: Booking['status']) => Promise<void>;
  deleteBooking: (id: string) => Promise<void>;

  createService: (data: Omit<Service, '$id' | '$createdAt'>) => Promise<void>;
  updateService: (id: string, data: Partial<Service>) => Promise<void>;
  deleteService: (id: string) => Promise<void>;

  createMessage: (data: { name: string; email: string; subject: string; message: string }) => Promise<void>;
  markMessageRead: (id: string) => Promise<void>;

  getAvailableSlots: (serviceId: string, date: string) => Promise<string[]>;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext<AppContextType | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAdmin } = useAuth();

  const [services,  setServices]  = useState<Service[]>([]);
  const [bookings,  setBookings]  = useState<Booking[]>([]);
  const [messages,  setMessages]  = useState<Message[]>([]);
  const [customers, setCustomers] = useState<CustomerUser[]>([]);
  const [dataLoading, setDataLoading] = useState(false);

  // ── Fetch helpers ──────────────────────────────────────────────────────────

  const fetchServices = useCallback(async () => {
    try {
      const res = await databases.listDocuments(DB_ID, COLLECTIONS.SERVICES, [
        Query.equal('status', 'active'),
        Query.limit(50),
      ]);
      setServices(res.documents as unknown as Service[]);
    } catch (e) {
      console.error('fetchServices:', e);
    }
  }, []);

  const fetchBookings = useCallback(async () => {
    if (!user) return;
    try {
      setDataLoading(true);
      const queries = [Query.limit(100), Query.orderDesc('$createdAt')];
      if (!isAdmin) queries.push(Query.equal('customerId', user.$id));
      const res = await databases.listDocuments(DB_ID, COLLECTIONS.BOOKINGS, queries);
      setBookings(res.documents as unknown as Booking[]);
    } catch (e) {
      console.error('fetchBookings:', e);
    } finally {
      setDataLoading(false);
    }
  }, [user, isAdmin]);

  const fetchMessages = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const res = await databases.listDocuments(DB_ID, COLLECTIONS.MESSAGES, [
        Query.limit(100),
        Query.orderDesc('$createdAt'),
      ]);
      setMessages(res.documents as unknown as Message[]);
    } catch (e) {
      console.error('fetchMessages:', e);
    }
  }, [isAdmin]);

  const fetchCustomers = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const res = await databases.listDocuments(DB_ID, COLLECTIONS.USERS, [
        Query.equal('role', 'customer'),
        Query.limit(100),
      ]);
      setCustomers(res.documents as unknown as CustomerUser[]);
    } catch (e) {
      console.error('fetchCustomers:', e);
    }
  }, [isAdmin]);

  // ── Bootstrap ──────────────────────────────────────────────────────────────

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  useEffect(() => {
    if (user) {
      fetchBookings();
      if (isAdmin) {
        fetchMessages();
        fetchCustomers();
      }
    } else {
      setBookings([]);
      setMessages([]);
      setCustomers([]);
    }
  }, [user, isAdmin]);

  // ── Booking actions ────────────────────────────────────────────────────────

  const createBooking = async (data: Omit<Booking, '$id' | '$createdAt'>) => {
    await databases.createDocument(DB_ID, COLLECTIONS.BOOKINGS, ID.unique(), data);
    await fetchBookings();
  };

  const updateBookingStatus = async (id: string, status: Booking['status']) => {
    await databases.updateDocument(DB_ID, COLLECTIONS.BOOKINGS, id, { status });
    await fetchBookings();
  };

  const deleteBooking = async (id: string) => {
    await databases.deleteDocument(DB_ID, COLLECTIONS.BOOKINGS, id);
    await fetchBookings();
  };

  // ── Service actions ────────────────────────────────────────────────────────

  const createService = async (data: Omit<Service, '$id' | '$createdAt'>) => {
    await databases.createDocument(DB_ID, COLLECTIONS.SERVICES, ID.unique(), data);
    await fetchServices();
  };

  const updateService = async (id: string, data: Partial<Service>) => {
    // Strip Appwrite system fields before update
    const { $id, $createdAt, ...payload } = data as Service;
    void $id; void $createdAt;
    await databases.updateDocument(DB_ID, COLLECTIONS.SERVICES, id, payload);
    await fetchServices();
  };

  const deleteService = async (id: string) => {
    await databases.deleteDocument(DB_ID, COLLECTIONS.SERVICES, id);
    await fetchServices();
  };

  // ── Message actions ────────────────────────────────────────────────────────

  const createMessage = async (data: {
    name: string; email: string; subject: string; message: string;
  }) => {
    await databases.createDocument(DB_ID, COLLECTIONS.MESSAGES, ID.unique(), {
      ...data,
      status: 'unread',
    });
  };

  const markMessageRead = async (id: string) => {
    await databases.updateDocument(DB_ID, COLLECTIONS.MESSAGES, id, { status: 'read' });
    await fetchMessages();
  };

  // ── Availability ───────────────────────────────────────────────────────────

  const getAvailableSlots = async (serviceId: string, date: string): Promise<string[]> => {
    const res = await databases.listDocuments(DB_ID, COLLECTIONS.BOOKINGS, [
      Query.equal('serviceId', serviceId),
      Query.equal('date', date),
      Query.limit(100),
    ]);
    const bookedTimes = res.documents
      .filter(b => b.status !== 'rejected')
      .map(b => b.time as string);
    return TIME_SLOTS.filter(slot => !bookedTimes.includes(slot));
  };

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <AppContext.Provider value={{
      services, bookings, messages, customers, dataLoading,
      fetchServices, fetchBookings, fetchMessages, fetchCustomers,
      createBooking, updateBookingStatus, deleteBooking,
      createService, updateService, deleteService,
      createMessage, markMessageRead, getAvailableSlots,
    }}>
      {children}
    </AppContext.Provider>
  );
};

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
