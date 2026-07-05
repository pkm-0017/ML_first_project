import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import UserAuth from './pages/UserAuth';
import UserDashboard from './pages/UserDashboard';
import SupportDashboard from './pages/SupportDashboard';
import AdminDashboard from './pages/AdminDashboard';
import TicketDetails from './pages/TicketDetails';
import Profile from './pages/Profile';
import { AuthContext } from './context/AuthContext';

function App() {
  const { isLoggedIn, user } = useContext(AuthContext);

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/auth" element={<UserAuth />} />
        <Route path="/user-dashboard" element={<Navigate to="/auth" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/auth" element={<UserAuth />} />
          <Route
            path="/"
            element={<Navigate to={user.role === 'Admin' ? '/admin-dashboard' : user.role === 'Support' ? '/support-dashboard' : '/user-dashboard'} replace />}
          />
          <Route
            path="/user-dashboard"
            element={user.role === 'User' ? <UserDashboard /> : <Navigate to="/" replace />}
          />
          <Route
            path="/support-dashboard"
            element={user.role === 'Support' ? <SupportDashboard /> : <Navigate to="/" replace />}
          />
          <Route
            path="/admin-dashboard"
            element={user.role === 'Admin' ? <AdminDashboard /> : <Navigate to="/" replace />}
          />
          <Route path="/ticket/:id" element={<TicketDetails />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to={user.role === 'Admin' ? '/admin-dashboard' : user.role === 'Support' ? '/support-dashboard' : '/user-dashboard'} replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
