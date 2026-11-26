import { createBrowserRouter } from 'react-router-dom'

import AppLayout from './AppLayout/AppLayout'

import marketingRoutes from './marketing/MarketingRoutes'
import docsRoutes from './docs/DocsRoutes'

import NotFound from '../shared/error/NotFound'
import LegalPage from '../domains/legal/LegalPage'

const router = createBrowserRouter([
  {
    Component: AppLayout,

    children: [
      ...marketingRoutes,
      ...docsRoutes,

      {
        path: '/privacy',
        element: <LegalPage slug="privacy-policy" />,
      },
      {
        path: '/terms',
        element: <LegalPage slug="terms-of-service" />,
      },

      {
        path: '*',
        Component: NotFound,
      },
    ],
  },
])

export default router
