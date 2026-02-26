import { useState, useEffect } from 'react';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useMutation, useQuery, useApolloClient } from '@apollo/client/react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import './Profile.scss';
import { PageHeader, ChangePasswordDialog } from '../../components';
import { PROFILE_QUERY } from '../../apollo/queries';
import { UPDATE_PROFILE_MUTATION } from '../../apollo/mutations';
import { useSnackbar } from '../../hooks';
import type { TChangePassProps, TInputGQL, TResponseGQL, UserProps } from '../../types';
import { useChangePasswordMutation } from '../../redux/apis';

type TProfileProps = {
  firstname: string;
  lastname?: string;
  email?: string;
};
type UpdateProfileResult = {
  updateProfile: TResponseGQL<{user: UserProps}>
};

const profileSchema: yup.ObjectSchema<TProfileProps> = yup.object({
  firstname: yup.string().required('First name is required'),
  lastname: yup.string().optional(),
  email: yup.string().email('Invalid email address'),
});

const Profile: React.FC = () => {
  const { showSnackbar } = useSnackbar();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [changePassword] = useChangePasswordMutation();

  const apolloClient = useApolloClient();
  const { data } = useQuery<{ profile: TProfileProps }>(PROFILE_QUERY, {
    notifyOnNetworkStatusChange: true
  });

  const [updateProfile, { loading }] = useMutation<UpdateProfileResult, TInputGQL<unknown>>(UPDATE_PROFILE_MUTATION);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TProfileProps>({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      firstname: '',
      lastname: '',
      email: '',
    },
  });

  useEffect(() => {
    if (data?.profile) {
      reset({
        firstname: data?.profile?.firstname,
        lastname: data?.profile?.lastname || '',
        email: data?.profile?.email || '',
      });
    }
  }, [reset, data]);

  const handlePassDialogClose = async (response: TChangePassProps | undefined) => {
    setConfirmOpen(open => (!open));
    if (response?.currentPassword) {
      const putData = {
        currentPassword: response?.currentPassword?.trim(),
        newPassword: response?.newPassword?.trim(),
        confirmPassword: response?.confirmPassword?.trim(),
      };
      try {
        const res = await changePassword(putData).unwrap();
        showSnackbar(res.message, 'success', 5000);
      } catch (error: unknown) {
        console.log("ERROR in handlePassDialogClose : ", error);
      }
    }
  };

  /**
   * Handle signup
   *
   * @param {TProfileProps} data
   */
  const handleUpdateProfile = async (data: TProfileProps) => {
    const input = {
      firstname: data?.firstname?.trim(),
      lastname: data?.lastname?.trim(),
    };

    try {
      const res = await updateProfile({ variables: { input } });
      const payload = res?.data?.updateProfile;
      if (payload?.success && payload.user) {
        apolloClient.writeQuery({
          query: PROFILE_QUERY,
          data: { profile: payload.user },
        });
        showSnackbar(payload.message, 'success');
      }
    } catch (error: unknown) {
      console.log("ERROR in handleUpdateProfile : ", error);
    }
  };

  return (
    <Box className="profile">
      <PageHeader
        title='Profile'
        hasButton={true}
        onButtonClick={() => setConfirmOpen(true)}
        buttonTitle='Change Password'
      />
      <Paper className="container">
        <form noValidate id="signup-form" onSubmit={handleSubmit(handleUpdateProfile)}>
          <Grid container spacing={2}>
            {/* Firstname */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="firstname"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="First Name"
                    placeholder="Enter your first name"
                    size="small"
                    error={!!errors?.firstname}
                    helperText={errors?.firstname?.message}
                    fullWidth
                    required
                  />
                )}
              />
            </Grid>
            {/* Lastname */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="lastname"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Last Name"
                    placeholder="Enter your last name"
                    size="small"
                    error={!!errors?.lastname}
                    helperText={errors?.lastname?.message}
                    fullWidth
                  />
                )}
              />
            </Grid>
            {/* Email */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="email"
                disabled
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Email"
                    placeholder="Enter you email address"
                    size="small"
                    type="email"
                    error={!!errors?.email}
                    helperText={errors?.email?.message}
                    fullWidth
                    required
                    disabled
                  />
                )}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Button fullWidth className='submit' type="submit" variant="contained" disabled={loading}>
                {loading ? <CircularProgress size={24} /> : 'Update Profile'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
      <ChangePasswordDialog
        isOpen={confirmOpen}
        onDialogClose={handlePassDialogClose}
      />
    </Box>
  )
};

export default Profile;
