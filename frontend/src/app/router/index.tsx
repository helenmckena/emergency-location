import { createBrowserRouter } from 'react-router-dom';

import { LandingPage } from '../../pages/landing/LandingPage';
import { SegmentPage } from '../../pages/landing/SegmentPage';
import { OperatorPage } from '../../pages/operator/OperatorPage';
import { OperatorRequestPage } from '../../pages/operator/OperatorRequestPage';
import { UserPage } from '../../pages/user/UserPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/for/:slug',
    element: <SegmentPage />,
  },
  {
    path: '/operator',
    element: <OperatorPage />,
  },
  {
    path: '/operator/:requestId',
    element: <OperatorRequestPage />,
  },
  {
    path: '/request/:requestId',
    element: <UserPage />,
  },
]);