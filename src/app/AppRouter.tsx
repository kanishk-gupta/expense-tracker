import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';

import { MainLayout, AuthLayout } from './layout';
import { SuspenseComponent, AuthenticatedRoute, UnauthenticatedRoute } from './components';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Settings = lazy(() => import('./pages/Settings'));
const Transactions = lazy(() => import('./pages/Transactions'));
const SignUp = lazy(() => import('./pages/SignUp'));
const SignIn = lazy(() => import('./pages/SignIn'));
const OtpVerification = lazy(() => import('./pages/OtpVerification'));
const Profile = lazy(() => import('./pages/Profile'));

const AppRouter = createBrowserRouter([
  {
    path: '/auth',
    element: (
      <SuspenseComponent>
        <UnauthenticatedRoute />
      </SuspenseComponent>
    ),
    children: [
      {
        element: <AuthLayout />,
        children: [
        { path: 'signup', element: <SignUp /> },
        { path: 'signin', element: <SignIn /> },
        { path: 'otp-verify', element: <OtpVerification /> },
        ]
      },
    ]
  },
  {
    path: '/',
    element: (
      <SuspenseComponent>
        <AuthenticatedRoute />
      </SuspenseComponent>
    ),
    children: [
      {
        element: <MainLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'expenses', element: <Transactions /> },
          { path: 'settings', element: <Settings /> },   
          { path: 'profile', element: <Profile /> },   
        ]
      }
         
    ]
  },
  {
    path: '*',
    element: (
      <SuspenseComponent>
        <NotFound />
      </SuspenseComponent>
    )
  }
  
]);

export default AppRouter;