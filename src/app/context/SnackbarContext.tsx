import { type ReactNode, createContext, useState, useCallback, useEffect } from 'react';
import Snackbar, { type SnackbarCloseReason } from '@mui/material/Snackbar';
import Alert , { type AlertColor } from '@mui/material/Alert';
import { snackHelper } from '../helpers';

const DEFAULT_DURATION: number = 4000;

type SnackbarContextType = {
  showSnackbar: (message: string, severity?: AlertColor, autoHideDuration?: number) => void;
};

type TSnackState = {
  open: boolean;
  message: string;
  severity?: AlertColor;
  autoHideDuration?: number;
};

export const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined);

export const SnackbarProvider = ({ children } : { children: ReactNode }) => {
  const [snackbar, setSnackbar] = useState<TSnackState>({
    open: false,
    message: '',
    severity: 'info',
    autoHideDuration: DEFAULT_DURATION,
  });

  useEffect(() => {
    snackHelper.setSnackbarTrigger(showSnackbar);
  }, []);


  /**
   * Opens the global snackbar and sets its message, severity and auto-hide duration.
   *
   * @param message - The text to display in the snackbar.
   * @param severity - The AlertColor level ('error' | 'warning' | 'info' | 'success'). Defaults to 'info'.
   * @param {number} autoHideDuration - How long (ms) the snackbar should remain visible before auto-hiding. Defaults to DEFAULT_DURATION.
   *
   * @returns void
   *
   * @remarks
   * - Memoized with useCallback (empty dependency array) to provide a stable function identity across renders.
   * - Causes a side effect by updating the snackbar state to { open: true, message, severity, autoHideDuration }.
   */
  const showSnackbar = useCallback((message: string, severity: AlertColor = 'info', autoHideDuration: number = DEFAULT_DURATION) => {
    setSnackbar({ open: true, message, severity, autoHideDuration });
  }, []);

  /**
   * Handles closing the snackbar, ignoring clickaway events.
   *
   * @param _event
   * @param reason
   */
  const handleClose = (_event?: React.SyntheticEvent | Event, reason?: SnackbarCloseReason) => {
    if (reason === 'clickaway') { return; }
    setSnackbar((snackbar) => ({ ...snackbar, open: false }));
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={snackbar.autoHideDuration}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={handleClose} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  )
};
