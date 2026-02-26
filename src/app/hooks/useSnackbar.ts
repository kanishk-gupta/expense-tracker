import { use } from 'react';
import { SnackbarContext } from '../context';

const useSnackbar = () => {
  const context = use(SnackbarContext);
  if (!context) throw new Error('useSnackbar must be used within a SnackbarProvider');
  return context;
};

export default useSnackbar;