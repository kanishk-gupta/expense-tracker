import { useState } from 'react';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link, useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

import Typography from '@mui/material/Typography';

import { useSigninMutation } from '../../redux/apis';
import './SignIn.scss';
import budgetImg from '../../../assets/budget.png';
// import { useSnackbar } from '../../hooks';
import { PasswordTextField } from '../../components';

type TSigninFormProps = {
  email: string;
  password: string;
};

const signinSchema: yup.ObjectSchema<TSigninFormProps> = yup.object({
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const SignIn: React.FC = () => {
  // const { showSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const [unverfied, setUnverified] = useState({ value: false, email: '' });
  const [signin, { isLoading }] = useSigninMutation();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TSigninFormProps>({
    resolver: yupResolver(signinSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  /**
   * Handle signin
   *
   * @param {TSigninFormProps} data
   */
  const handleSignin = async (data: TSigninFormProps) => {
    try {
      setUnverified({ value: false, email: '' });
      await signin(data).unwrap();
      navigate("/");
    } catch (error: any) {
      console.log("ERROR in handleSignin : ", error);
      if (error?.data?.code === 'AccountNotVerifiedException') {
        setUnverified({ value: true, email: data.email });
      }
    }
  };

  /* useEffect(() => {
    console.log("isLoading :", isLoading);
    console.log("isError :", isError);
    console.log("error :", error?.data?.code);
    console.log("isSuccess :", isSuccess);
  }, [isLoading, isError, error, isSuccess]); */

  return (
    <Box className="auth-container signin">
      <Card className="card">
        <Box className="header">
          <img src={budgetImg} alt="Logo" width={60} height={60} />
          <CardHeader className='title' title="Sign In" subheader="Your journey to financial freedom starts here" />
        </Box>
        <CardContent>
          {unverfied?.value && (
            <Alert severity="error" className='error-alert'>
              Email not verified. If this is your account <Link to="/auth/otp-verify" state={{ email: unverfied?.email, source: 'signin' }}>click here to verify</Link>
            </Alert>
          )}
          <form noValidate id="signin-form" onSubmit={handleSubmit(handleSignin)}>
            {/* Email */}
            <Controller
              name="email"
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
                />
              )}
            />
            {/* Password */}
            <PasswordTextField
              name="password"
              label="Password"
              placeholder="Enter password"
              control={control}
              errors={errors}
            />
            <Box className="subtext">
              <Typography variant="subtitle2" color="textDisabled">Don't have an account?</Typography>
              <Button size="small" type="button" onClick={() => navigate('/auth/signup')}>Sign Up</Button>
            </Box>
            <Button className='submit' type="submit" variant="contained" disabled={isLoading}>
              {isLoading ? <CircularProgress size={24} /> : 'Sign In'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  )
};

export default SignIn;
