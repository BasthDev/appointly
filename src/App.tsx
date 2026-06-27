import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// ── Contexts ──────────────────────────────────────────────────────────────────
import { AuthProvider } from './context/AuthContext';
import { AppProvider }  from './context/AppContext';

// ── Guards ────────────────────────────────────────────────────────────────────
import ProtectedRoute from './components/ProtectedRoute';

// ── Public Pages ──────────────────────────────────────────────────────────────
import Home           from './pages/Home';
import About          from './pages/About';
import ServicesPage   from './pages/Services';
import Contact        from './pages/Contact';
import Login          from './pages/Login';
import Register       from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

// ── Customer Pages ────────────────────────────────────────────────────────────
import CustomerDashboard from './pages/customer/Dashboard';
import BookAppointment   from './pages/customer/BookAppointment';
import MyBookings        from './pages/customer/MyBookings';
import CustomerProfile   from './pages/customer/Profile';

// ── Admin Pages ───────────────────────────────────────────────────────────────
import AdminDashboard from './pages/admin/Dashboard';
import AdminBookings  from './pages/admin/Bookings';
import AdminServices  from './pages/admin/Services';
import AdminCustomers from './pages/admin/Customers';
import AdminMessages  from './pages/admin/Messages';
import AdminSettings  from './pages/admin/Settings';

// ─────────────────────────────────────────────────────────────────────────────

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <Routes>

            {/* ── Public ─────────────────────────────────────────────── */}
            <Route path="/"                element={<Home />}           />
            <Route path="/about"           element={<About />}          />
            <Route path="/services"        element={<ServicesPage />}   />
            <Route path="/contact"         element={<Contact />}        />
            <Route path="/login"           element={<Login />}          />
            <Route path="/register"        element={<Register />}       />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* ── Customer (protected) ───────────────────────────────── */}
            <Route element={<ProtectedRoute role="customer" />}>
              <Route path="/customer"           element={<Navigate to="/customer/dashboard" replace />} />
              <Route path="/customer/dashboard" element={<CustomerDashboard />} />
              <Route path="/customer/book"      element={<BookAppointment   />} />
              <Route path="/customer/bookings"  element={<MyBookings        />} />
              <Route path="/customer/profile"   element={<CustomerProfile   />} />
            </Route>

            {/* ── Admin (protected) ──────────────────────────────────── */}
            <Route element={<ProtectedRoute role="admin" />}>
              <Route path="/admin"            element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard"  element={<AdminDashboard />} />
              <Route path="/admin/bookings"   element={<AdminBookings  />} />
              <Route path="/admin/services"   element={<AdminServices  />} />
              <Route path="/admin/customers"  element={<AdminCustomers />} />
              <Route path="/admin/messages"   element={<AdminMessages  />} />
              <Route path="/admin/settings"   element={<AdminSettings  />} />
            </Route>

            {/* ── Fallback ───────────────────────────────────────────── */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
