import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

import { useSignupMutation } from '../../redux/apis';
import './SignUp.scss';
import budgetImg from '../../../assets/budget.png';
import { useSnackbar } from '../../hooks';
import { PasswordTextField } from '../../components';

type TSignupFormProps = {
  firstname: string;
  lastname?: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const signupSchema: yup.ObjectSchema<TSignupFormProps> = yup.object({
  firstname: yup.string().required('First name is required'),
  lastname: yup.string().optional(),
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

const SignUp: React.FC = () => {
  const { showSnackbar } = useSnackbar();
  // const [signup, { isLoading, isError, error, isSuccess }] = useSignupMutation();
  const [signup, { isLoading }] = useSignupMutation();
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    // reset,
    formState: { errors },
  } = useForm<TSignupFormProps>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      firstname: '',
      lastname: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  /**
   * Handle signup
   *
   * @param {TSignupFormProps} data
   */
  const handleSignup = async (data: TSignupFormProps) => {
    const postData = {
      firstname: data?.firstname?.trim(),
      lastname: data?.lastname?.trim(),
      email: data?.email?.trim(),
      password: data?.password?.trim(),
    };
    try {
      const res = await signup(postData).unwrap();
      console.log("res : ", res);
      navigate('/auth/otp-verify', { state: { email: postData?.email, source: 'signup' } });
      showSnackbar(res.message, 'success', 10000);
    } catch (error: unknown) {
      console.log("ERROR in handleSignup : ", error);
    }
  };

  return (
    <Box className="auth-container signup">
      <Card className="card">
        <Box className="header">
          <img src={budgetImg} alt="Logo" width={60} height={60} />
          <CardHeader className='title' title="Sign Up" subheader="Create your account to start your financial journey" />
        </Box>
        <CardContent>
          <form noValidate id="signup-form" onSubmit={handleSubmit(handleSignup)}>
            {/* Firstname */}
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
            {/* Lastname */}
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
            {/* Confirm Password */}
            <PasswordTextField
              name="confirmPassword"
              label="Confirm Password"
              placeholder="Enter confirm password"
              control={control}
              errors={errors}
            />
            
            <Box className="subtext">
              <Typography variant="subtitle2" color="textDisabled">Already have an account?</Typography>
              <Button size="small" type="button" onClick={() => navigate}>Sign in</Button>
            </Box>
            <Button className='submit' type="submit" variant="contained" disabled={isLoading}>
              {isLoading ? <CircularProgress size={24} /> : 'Sign Up'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  )
};

export default SignUp;
