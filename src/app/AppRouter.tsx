import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';

import { MainLayout } from './layout';
import { SuspenseComponent } from './components';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));

const AppRouter = createBrowserRouter([
  {
    path: '/',
    element: (
      <SuspenseComponent>
        <MainLayout />
      </SuspenseComponent>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: 'expenses',
        element: <Dashboard />
      },
      {
        path: '*',
        element: (
          <SuspenseComponent>
            <NotFound />
          </SuspenseComponent>
        )
      }
    ]
  },
  
]);

export default AppRouter;