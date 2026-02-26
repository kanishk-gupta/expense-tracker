import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Box from '@mui/material/Box';
// import DialogContentText from '@mui/material/DialogContentText';

import PasswordTextField from '../PasswordTextField';
import type { TChangePassProps } from '../../types';


type TChangePasswordDialog = {
  isOpen: boolean;
  onDialogClose: (response?: TChangePassProps | undefined) => void;
};

const changePassSchema: yup.ObjectSchema<TChangePassProps> = yup.object({
  currentPassword: yup
    .string()
    .required('Cuerrnt password is required'),
  newPassword: yup
    .string()
    .min(6, 'New password must be at least 6 characters')
    .required('New password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword')], 'Passwords must match')
    .required('Confirm password is required'),
});

const ChangePasswordDialog: React.FC<TChangePasswordDialog> = ({
  isOpen = false,
  onDialogClose
}) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TChangePassProps>({
    resolver: yupResolver(changePassSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  /**
   * Handle change password
   *
   * @param {TChangePassProps} data
   */
  const handlePasswordChange = async (data: TChangePassProps) => {
    reset();
    onDialogClose(data);
  };

  /**
   * Handle close confirm password dialog
   */
  const handleClose = () => {
    reset();
    onDialogClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      aria-labelledby="changepass-dialog-title"
      aria-describedby="changepass-dialog-description"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="changepass-dialog-title">Change Password</DialogTitle>
      <Box
        component="form"
        noValidate
        id="change-password-form"
        onSubmit={handleSubmit(handlePasswordChange)}
      >
        <DialogContent 
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            paddingTop: '8px !important',
          }}
        >
          {/* <DialogContentText id="changepass-dialog-description">Change your password</DialogContentText> */}
          {/* Current Password */}
          <PasswordTextField
            name="currentPassword"
            label="Current Password"
            placeholder="Enter current password"
            control={control}
            errors={errors}
            autoComplete="current-password"
            autoFocus
          />
          {/* New Password */}
          <PasswordTextField
            name="newPassword"
            label="New Password"
            placeholder="Enter new password"
            control={control}
            errors={errors}
            autoComplete="new-password"
          />
          {/* Confirm Password */}
          <PasswordTextField
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Enter confirm password"
            control={control}
            errors={errors}
            autoComplete="new-password"
          />
        </DialogContent>
        <DialogActions>
          <Button type="button" onClick={handleClose} color='inherit'>Cancel</Button>
          <Button type="submit" color="primary">Change Password</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
export default ChangePasswordDialog;