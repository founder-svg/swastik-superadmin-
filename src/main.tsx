import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@swastik/core/context/AuthContext';
import SuperAdminDashboardApp from '@swastik/core/pages/super-admin/SuperAdminDashboardApp';
import '@swastik/core/components/viewer3d/viewer3d.css';

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <BrowserRouter basename="/">
      <SuperAdminDashboardApp />
    </BrowserRouter>
  </AuthProvider>,
);
