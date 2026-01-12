import React from 'react';
import { RouterProvider } from 'react-router/dom';
import { ThemeProvider, CssBaseline } from '@mui/material';

import './App.scss';
import { useCreateTheme } from './theme';
import AppRouter from './AppRouter';
import { ErrorBoundary } from './components';

const App = () => {
  const theme = useCreateTheme();
  // console.log("theme : ", theme);

  return (
    <React.StrictMode>
      <ThemeProvider theme={theme}>
        <ErrorBoundary>
          <CssBaseline />
          <RouterProvider router={AppRouter} />
        </ErrorBoundary>
      </ThemeProvider>
    </React.StrictMode>
  )
};

export default App;