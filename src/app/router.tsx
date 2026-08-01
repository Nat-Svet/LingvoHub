import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { LandingPage } from '@/pages/landing/LandingPage'

/**
 * Stage 1: landing only.
 * Stage 2/3 stubs — add routes without restructuring:
 *   /blog, /pricing, /reviews  (Stage 2)
 *   /auth, /dashboard          (Stage 3)
 */
const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  // { path: '/auth', element: <AuthPage /> },
  // { path: '/dashboard', element: <DashboardPage /> },
  // { path: '/blog', element: <BlogPage /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
