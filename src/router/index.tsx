import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import AdminDashboard from '../routes/AdminDashboard'
import Tenants from '../routes/Tenants'
import NotFound from '../routes/NotFound'
import ErrorBoundary from '../routes/ErrorBoundary'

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
