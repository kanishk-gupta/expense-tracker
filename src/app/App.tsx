import React from 'react';
import { RouterProvider } from 'react-router/dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { ApolloProvider } from '@apollo/client/react';

import './App.scss';
import { useCreateTheme } from './theme';
import AppRouter from './AppRouter';
import { ErrorBoundary } from './components';
import { SnackbarProvider } from './context';
import apolloClient from './apollo/client';

const App: React.FC = () => {
  const theme = useCreateTheme();

  return (
    <React.StrictMode>
      <ThemeProvider theme={theme}>
        <AppContent />
      </ThemeProvider>
    </React.StrictMode>
  )
};

// Note: Done to use "useMuiBreakpointCssVars" hook
const AppContent: React.FC = () => {
  // useMuiBreakpointCssVars();  //  Injects theme variables
  return (
    <ErrorBoundary>
      <SnackbarProvider>
        <ApolloProvider client={apolloClient}>
          <CssBaseline />
          <RouterProvider router={AppRouter} />
        </ApolloProvider>
      </SnackbarProvider>
    </ErrorBoundary>
  )
};

export default App;