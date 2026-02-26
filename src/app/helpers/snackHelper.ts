import type { AlertColor } from "@mui/material/Alert";

type OpenSnackbarFn = (message: string, severity?: AlertColor) => void;

let openSnackbarFn: OpenSnackbarFn = () => {};

const setSnackbarTrigger = (fn: OpenSnackbarFn): void => {
  openSnackbarFn = fn;
};

const triggerGlobalSnackbar = (message: string, severity: AlertColor = 'error'): void => {
  openSnackbarFn(message, severity);
};

export default {
  setSnackbarTrigger,
  triggerGlobalSnackbar,
};
