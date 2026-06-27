/**
 * Appointly — Appwrite Database Setup Script
 * ============================================
 * Creates all collections, attributes, indexes, and seeds data.
 *
 * Usage:
 *   1. Copy .env.example → .env  and fill in your credentials
 *   2. npm run setup
 */

import { Client, Databases, Users, ID, Permission, Role } from 'node-appwrite';
import 'dotenv/config';

// ── Config ──────────────────────────────────────────────────────────────────

const ENDPOINT   = process.env.VITE_APPWRITE_ENDPOINT  || 'https://cloud.appwrite.io/v1';
const PROJECT_ID = process.env.VITE_APPWRITE_PROJECT_ID;
const API_KEY    = process.env.APPWRITE_API_KEY;
const DB_ID      = process.env.VITE_APPWRITE_DATABASE_ID || 'appointly_db';

if (!PROJECT_ID || !API_KEY) {
  console.error('\n❌  Missing required environment variables!');
  console.error('    Please set VITE_APPWRITE_PROJECT_ID and APPWRITE_API_KEY in your .env file.\n');
  process.exit(1);
}

const client = new Client()
  .setEndpoint(ENDPOINT)
  .setProject(PROJECT_ID)
  .setKey(API_KEY);

const db       = new Databases(client);
const usersApi = new Users(client);

// ── Helpers ──────────────────────────────────────────────────────────────────

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function safeCreate(label, fn) {
  try {
    const result = await fn();
    console.log(`   ✅  ${label}`);
    return result;
  } catch (err) {
    if (err?.code === 409) {
      console.log(`   ℹ️   ${label} — already exists, skipping`);
    } else {
      console.warn(`   ⚠️   ${label}: ${err?.message}`);
    }
  }
}

async function strAttr(col, key, size, required, def = null) {
  await safeCreate(`attr:${col}.${key}`, () =>
    db.createStringAttribute(DB_ID, col, key, size, required, def)
  );
  await sleep(150);
}

async function floatAttr(col, key, required, min = null, max = null, def = null) {
  await safeCreate(`attr:${col}.${key}`, () =>
    db.createFloatAttribute(DB_ID, col, key, required, min, max, def)
  );
  await sleep(150);
}

async function enumAttr(col, key, elements, required, def = null) {
  // If we have a default value, we should set required to false so Appwrite accepts it
  const isRequired = def !== null ? false : required;
  await safeCreate(`attr:${col}.${key}`, () =>
    db.createEnumAttribute(DB_ID, col, key, elements, isRequired, def)
  );
  await sleep(150);
}

// ── Database ─────────────────────────────────────────────────────────────────

async function createDatabase() {
  console.log('\n📦  Creating database…');
  await safeCreate(`database: ${DB_ID}`, () =>
    db.create(DB_ID, 'Appointly Database')
  );
}

// ── Collections ───────────────────────────────────────────────────────────────

async function setupBookings() {
  console.log('\n📋  Setting up [bookings] collection…');
  await safeCreate('collection: bookings', () =>
    db.createCollection(DB_ID, 'bookings', 'Bookings', [
      Permission.read(Role.users()),
      Permission.create(Role.users()),
      Permission.update(Role.users()),
      Permission.delete(Role.users()),
    ])
  );
  await sleep(600);
  await strAttr('bookings', 'customerId',    255, true);
  await strAttr('bookings', 'customerName',  255, true);
  await strAttr('bookings', 'customerEmail', 255, true);
  await strAttr('bookings', 'serviceId',     255, true);
  await strAttr('bookings', 'serviceName',   255, true);
  await strAttr('bookings', 'date',          50,  true);
  await strAttr('bookings', 'time',          50,  true);
  await strAttr('bookings', 'notes',         2000, false);
  await enumAttr('bookings', 'status', ['pending','approved','rejected','completed'], true, 'pending');
  await sleep(1200);
  await safeCreate('index: bookings.byCustomer', () => db.createIndex(DB_ID, 'bookings', 'byCustomer', 'key', ['customerId']));
  await safeCreate('index: bookings.byDate',     () => db.createIndex(DB_ID, 'bookings', 'byDate',     'key', ['date']));
  await safeCreate('index: bookings.byStatus',   () => db.createIndex(DB_ID, 'bookings', 'byStatus',   'key', ['status']));
}

async function setupServices() {
  console.log('\n🛠️   Setting up [services] collection…');
  await safeCreate('collection: services', () =>
    db.createCollection(DB_ID, 'services', 'Services', [
      Permission.read(Role.any()),
      Permission.create(Role.users()),
      Permission.update(Role.users()),
      Permission.delete(Role.users()),
    ])
  );
  await sleep(600);
  await strAttr('services', 'name',        255,  true);
  await strAttr('services', 'duration',    50,   true);
  await floatAttr('services', 'price',     true, 0);
  await strAttr('services', 'description', 1000, true);
  await strAttr('services', 'image',       500,  false);
  await strAttr('services', 'category',    100,  false);
  await enumAttr('services', 'status', ['active','inactive'], true, 'active');
}

async function setupMessages() {
  console.log('\n💬  Setting up [messages] collection…');
  await safeCreate('collection: messages', () =>
    db.createCollection(DB_ID, 'messages', 'Messages', [
      Permission.read(Role.users()),
      Permission.create(Role.any()),
      Permission.update(Role.users()),
      Permission.delete(Role.users()),
    ])
  );
  await sleep(600);
  await strAttr('messages', 'name',    255,  true);
  await strAttr('messages', 'email',   255,  true);
  await strAttr('messages', 'subject', 255,  true);
  await strAttr('messages', 'message', 2000, true);
  await enumAttr('messages', 'status', ['unread','read'], true, 'unread');
}

async function setupUsers() {
  console.log('\n👥  Setting up [users] collection…');
  await safeCreate('collection: users', () =>
    db.createCollection(DB_ID, 'users', 'Users', [
      Permission.read(Role.users()),
      Permission.create(Role.users()),
      Permission.update(Role.users()),
      Permission.delete(Role.users()),
    ])
  );
  await sleep(600);
  await strAttr('users', 'userId', 255, true);
  await strAttr('users', 'name',   255, true);
  await strAttr('users', 'email',  255, true);
  await strAttr('users', 'phone',  50,  false);
  await enumAttr('users', 'role', ['customer','admin'], true, 'customer');
  await sleep(1200);
  await safeCreate('index: users.byUserId (unique)', () =>
    db.createIndex(DB_ID, 'users', 'byUserId', 'unique', ['userId'])
  );
  await safeCreate('index: users.byRole', () =>
    db.createIndex(DB_ID, 'users', 'byRole', 'key', ['role'])
  );
}

// ── Seed Data ─────────────────────────────────────────────────────────────────

async function seedServices() {
  console.log('\n🌱  Seeding services… (waiting for attributes to be ready)');
  await sleep(3000);

  const SERVICES = [
    {
      name: 'Consultation',
      duration: '60 min',
      price: 50,
      description: 'Professional one-on-one consultation with our expert advisors. Get personalized guidance tailored to your specific needs.',
      category: 'General',
      status: 'active',
    },
    {
      name: 'Haircut & Styling',
      duration: '45 min',
      price: 35,
      description: 'Expert haircut and styling by our professional team. Walk in feeling ordinary, walk out feeling extraordinary.',
      category: 'Beauty',
      status: 'active',
    },
    {
      name: 'Full Body Massage',
      duration: '90 min',
      price: 80,
      description: 'Deeply relaxing full body massage therapy to relieve stress, reduce muscle tension, and restore overall wellbeing.',
      category: 'Wellness',
      status: 'active',
    },
    {
      name: 'Dental Checkup',
      duration: '30 min',
      price: 60,
      description: 'Comprehensive dental examination and professional cleaning to ensure your oral health stays in top condition.',
      category: 'Medical',
      status: 'active',
    },
  ];

  for (const svc of SERVICES) {
    await safeCreate(`service: ${svc.name}`, () =>
      db.createDocument(DB_ID, 'services', ID.unique(), svc)
    );
    await sleep(400);
  }
}

async function createAdminUser() {
  console.log('\n👤  Creating admin user…');

  const EMAIL    = 'admin@appointly.com';
  const PASSWORD = 'Admin@123!';
  const NAME     = 'Admin';

  let adminId;
  try {
    const admin = await usersApi.create(ID.unique(), EMAIL, undefined, PASSWORD, NAME);
    adminId = admin.$id;
    await usersApi.updatePrefs(adminId, { role: 'admin', phone: '+1 (555) 000-0000' });
    console.log(`   ✅  Auth user created`);
  } catch (err) {
    if (err?.code === 409) {
      console.log('   ℹ️   Admin auth user already exists');
      // Try to find existing admin
      const list = await usersApi.list();
      const existing = list.users.find(u => u.email === EMAIL);
      if (existing) adminId = existing.$id;
    } else {
      console.warn('   ⚠️   Could not create auth user:', err?.message);
    }
  }

  if (adminId) {
    await safeCreate('user document: admin', () =>
      db.createDocument(DB_ID, 'users', ID.unique(), {
        userId: adminId,
        name:   NAME,
        email:  EMAIL,
        phone:  '+1 (555) 000-0000',
        role:   'admin',
      })
    );
  }

  console.log('\n  ┌─────────────────────────────────────┐');
  console.log('  │  Admin Credentials                  │');
  console.log(`  │  Email:    ${EMAIL.padEnd(26)}│`);
  console.log(`  │  Password: ${PASSWORD.padEnd(26)}│`);
  console.log('  └─────────────────────────────────────┘');
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log('\n🚀  Appointly — Appwrite Setup');
  console.log('════════════════════════════════════');
  console.log(`   Endpoint:  ${ENDPOINT}`);
  console.log(`   Project:   ${PROJECT_ID}`);
  console.log(`   Database:  ${DB_ID}`);

  try {
    await createDatabase();
    await setupBookings();
    await setupServices();
    await setupMessages();
    await setupUsers();
    await seedServices();
    await createAdminUser();

    console.log('\n\n✨  Setup complete!');
    console.log('════════════════════════════════════');
    console.log('Next steps:');
    console.log('  1. In Appwrite Console → Project → Settings → Platforms,');
    console.log('     add "Web" platform with hostname: localhost');
    console.log('  2. npm run dev\n');
  } catch (err) {
    console.error('\n❌  Setup failed:', err?.message);
    console.error(err);
    process.exit(1);
  }
}

main();
