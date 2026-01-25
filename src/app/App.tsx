import React from 'react';
import { RouterProvider } from 'react-router/dom';
import { ThemeProvider, CssBaseline } from '@mui/material';

import './App.scss';
import { useCreateTheme } from './theme';
import AppRouter from './AppRouter';
import { ErrorBoundary } from './components';
// import { useMuiBreakpointCssVars } from './hooks';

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

const AppContent: React.FC = () => {
  // useMuiBreakpointCssVars();  //  Injects theme variables
  return (
    <ErrorBoundary>
      <CssBaseline />
      <RouterProvider router={AppRouter} />
    </ErrorBoundary>
  )
};

export default App;