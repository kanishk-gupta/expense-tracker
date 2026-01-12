import React, { Suspense } from 'react';

import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

interface SuspenseComponentProps {
  fallback?: React.ReactNode,
  children: React.ReactNode,
}

const SuspenseComponent = ({ fallback, children }: SuspenseComponentProps) => {

  fallback = fallback || (
    <Box sx={{
      display: "flex",
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      width: '100vw',
      zIndex: (theme) => theme.zIndex.drawer + 1,
    }}>
      <CircularProgress color="primary" />
    </Box>
  );

  return (
    <Suspense fallback={fallback}>
      {children}
    </Suspense>
  );
}

export default SuspenseComponent;
