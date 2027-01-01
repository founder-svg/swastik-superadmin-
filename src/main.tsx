import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@swastik/core/context/AuthContext';
import SuperAdminDashboardApp from '@swastik/core/pages/super-admin/SuperAdminDashboardApp';
import UnifiedLoginPage from '@swastik/core/pages/auth/UnifiedLoginPage';
import SignupPage from '@swastik/core/pages/auth/SignupPage';
import VerifyOtpPage from '@swastik/core/pages/auth/VerifyOtpPage';
import '@swastik/core/components/viewer3d/viewer3d.css';

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/login" element={<UnifiedLoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/verify-otp" element={<VerifyOtpPage />} />
        <Route path="*" element={<SuperAdminDashboardApp />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>,
);
