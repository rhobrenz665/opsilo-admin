import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import AdminLayout from '../layouts/AdminLayout'
import AdminDashboard from '../routes/admin/admin-dashboard'
import Tenants from '../routes/Tenants'
import NotFound from '../routes/not-found'
import ErrorBoundary from '../routes/error-boundary'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        path: 'admin',
        // loader: requireAuth,
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'tenants', element: <Tenants /> },
        ],
      },

      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router