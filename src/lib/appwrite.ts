import { Client, Account, Databases, ID, Query } from 'appwrite';

// ─── Client ───────────────────────────────────────────────────────────────────

const client = new Client();

client
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID || '');

// ─── Services ────────────────────────────────────────────────────────────────

export const account = new Account(client);
export const databases = new Databases(client);

// ─── Constants ───────────────────────────────────────────────────────────────

export const DB_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID || 'appointly_db';

export const COLLECTIONS = {
  BOOKINGS: 'bookings',
  SERVICES:  'services',
  MESSAGES:  'messages',
  USERS:     'users',
} as const;

export const TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
];

// ─── Re-exports ───────────────────────────────────────────────────────────────

export { ID, Query };
export default client;
