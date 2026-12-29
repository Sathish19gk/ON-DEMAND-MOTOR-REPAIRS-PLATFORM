import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import Auth from './pages/Auth';
import RequestService from './pages/RequestService';
import MechanicListing from './pages/MechanicListing';
import JobTracking from './pages/JobTracking';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import MechanicDashboard from './pages/MechanicDashboard';
import GoogleCallback from './pages/GoogleCallback';
import BookingSuccess from './pages/BookingSuccess';
import MechanicConnect from './pages/MechanicConnect';
import { Bell, X } from 'lucide-react';


const NotificationBell = ({ notifications, unreadCount, onMarkRead }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button 
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) onMarkRead();
        }}
        className="relative p-2 text-white/80 hover:text-white transition-all"
      >
        <Bell size={24} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-surface-container-high z-[60] overflow-hidden text-on-surface">
          <div className="p-4 border-b border-surface-container-high flex justify-between items-center">
            <span className="font-bold">Notifications</span>
            <button onClick={() => setIsOpen(false)}><X size={18} /></button>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-sm text-on-surface-variant italic">No new alerts</div>
            ) : (
              notifications.map((n, i) => (
                <div key={i} className="p-4 border-b border-surface-container-high hover:bg-surface-lowest transition-colors">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">{n.type?.replace('_', ' ') || 'New Alert'}</p>
                  <p className="text-sm font-medium">{n.description}</p>
                  <p className="text-[10px] opacity-40 mt-2">{new Date(n.timestamp).toLocaleTimeString()}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Shared Layout Wrapper
const Layout = ({ children }) => {
  const { user, logout, notifications, unreadCount, markNotificationsRead } = useApp();

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <nav className="sticky top-0 z-50 bg-primary-container/90 backdrop-blur-xl px-6 py-4 flex justify-between items-center shadow-lg transition-all duration-300">
        <div className="text-white font-display font-extrabold text-2xl tracking-tighter">GUARDIAN</div>
        <div className="flex gap-6 items-center">
          {user ? (
            <>
              {user.role === 'customer' && <a href="/request" className="text-white/80 hover:text-white font-medium">Request Repair</a>}
              {user.role === 'mechanic' && <a href="/mechanic-dashboard" className="text-white/80 hover:text-white font-medium">Dashboard</a>}

              <NotificationBell 
                notifications={notifications} 
                unreadCount={unreadCount} 
                onMarkRead={markNotificationsRead} 
              />
              <a href="/profile" className="text-white/80 hover:text-white font-medium">Profile</a>
              <button 
                onClick={logout}
                className="bg-red-500/10 hover:bg-red-500/20 text-red-100 hover:text-white border border-red-500/20 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>

              <a href="/auth" className="text-white/80 hover:text-white font-medium transition-colors">Sign In</a>
              <a href="/auth?signup=true" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-2 rounded-xl font-semibold transition-all backdrop-blur-sm">Get Started</a>
            </>
          )}
        </div>
      </nav>
      <main className="flex-1">
        {children}
      </main>
      <footer className="bg-surface-container-highest/50 py-12 px-6 text-center mt-auto border-t border-surface-container-high">
        <p className="text-on-surface-variant font-medium">© 2026 Guardian Roadside. Precision Care. Trusted Mechanics.</p>
      </footer>
    </div>
  );
};

const ProtectedRoute = ({ role, children }) => {
  const { user } = useApp();
  if (!user) return <Navigate to="/auth" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout><LandingPage /></Layout>} />
          <Route path="/auth" element={<Layout><Auth /></Layout>} />
          <Route path="/auth/callback" element={<GoogleCallback />} />

          
          {/* Customer Routes */}
          <Route path="/request" element={<ProtectedRoute role="customer"><RequestService /></ProtectedRoute>} />
          <Route path="/mechanics" element={<ProtectedRoute role="customer"><MechanicListing /></ProtectedRoute>} />
          <Route path="/booking-success/:id" element={<ProtectedRoute role="customer"><BookingSuccess /></ProtectedRoute>} />
          <Route path="/connect/:id" element={<ProtectedRoute role="customer"><MechanicConnect /></ProtectedRoute>} />
          <Route path="/tracking/:id" element={<ProtectedRoute role="customer"><JobTracking /></ProtectedRoute>} />
          
          {/* Shared Routes */}
          <Route path="/chat/:id" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          
          {/* Mechanic Routes */}
          <Route path="/mechanic-dashboard" element={<ProtectedRoute role="mechanic"><MechanicDashboard /></ProtectedRoute>} />
          
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
