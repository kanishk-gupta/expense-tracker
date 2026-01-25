import { type FC } from 'react';
import Button, { type ButtonProps } from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';


type TConfirmationDialog = {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  confirmText?:  string;
  cancelText?: string;
  confirmColor?: ButtonProps['color'];
  callbackId?: string;
  onDialogClose: (response?: boolean | undefined) => void;
};

const ConfirmationDialog: FC<TConfirmationDialog> = ({
  isOpen = false,
  title = '',
  subtitle = '',
  confirmText = 'Yes',
  cancelText = 'No',
  confirmColor = 'primary',
  onDialogClose
  }) => {

  return (
    <Dialog
      open={isOpen}
      onClose={() => onDialogClose(false)}
      aria-labelledby="confirmation-dialog-title"
      aria-describedby="confirmation-dialog-description"
    >
      <DialogTitle id="confirmation-dialog-title">
        {title}
      </DialogTitle>
      <DialogContent>
        <DialogContentText id="confirmation-dialog-description">
          {subtitle}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => onDialogClose(false)} color='inherit'>{cancelText}</Button>
        <Button onClick={() => onDialogClose(true)} color={confirmColor} autoFocus>{confirmText}</Button>
      </DialogActions>
    </Dialog>
  );
};
export default ConfirmationDialog;