import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import AdminDashboard from '../routes/admin/AdminDashboard'
import Tenants from '../routes/admin/Tenants'
import NotFound from '../routes/NotFound'
import ErrorBoundary from '../routes/ErrorBoundary'

import { registerLicense } from '@syncfusion/ej2-base'
registerLicense(import.meta.env.VITE_SYNCFUSION_LICENSE_KEY)


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // layout route with <Outlet />
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'tenants', element: <Tenants /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
