import { useRef, useState, useEffect } from 'react';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useLocation, useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import Typography from '@mui/material/Typography';

import { useVerifyOTPMutation, useResendOTPMutation } from '../../redux/apis';
import './OtpVerification.scss';
import budgetImg from '../../../assets/budget.png';
import { useSnackbar } from '../../hooks';

type OTPVerificationFormProps = {
  otp: string;
};

const verificationSchema: yup.ObjectSchema<OTPVerificationFormProps> = yup.object({
  otp: yup.string().required("OTP is required").matches(/^\d{6}$/, "OTP must be of 6 digits")
});

const OtpVerification: React.FC = () => {
  const { showSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const location = useLocation();
  const [verifyOTP, { isLoading }] = useVerifyOTPMutation();
  const [resendOTP, { isLoading: isResendLoading }] = useResendOTPMutation();
  const [timer, setTimer] = useState<number>(0);
  const intervalRef = useRef<number | null>(null);
  const email = location?.state?.email;
  const source = location?.state?.source;
  const rensendCallRef = useRef<boolean>(false);

  useEffect(() => {
    if (!email) { navigate("/"); } // If email doesn't exist then navigate to root

    if (!isResendLoading && email && !rensendCallRef.current && source === 'signin') {
      rensendCallRef.current = true;
      resendOTP({ email }).unwrap().finally(() => {
        rensendCallRef.current = false;
      });
    }  
  }, [email, source]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<OTPVerificationFormProps>({
    resolver: yupResolver(verificationSchema),
    defaultValues: {
      otp: '',
    },
    reValidateMode: 'onChange',
    mode: 'onTouched'
  });

  /**
   * Handle signin
   *
   * @param {OTPVerificationFormProps} data
   */
  const handleVerifyOTP = async (data: OTPVerificationFormProps) => {
    try {
      const result = await verifyOTP({ email, otp: data.otp }).unwrap();
      showSnackbar(result?.message, 'success', 10000);
      navigate("/");
    } catch (error: unknown) {
      console.log("ERROR in handleVerifyOTP : ", error);
    }
  };

  /**
   * Reset the OTP resend countdown and start a 1-second decrementing interval.
   *
   * Sets the visible/logic timer back to 30 seconds and assigns a repeating
   * interval to `intervalRef.current` that decrements the timer state by 1 every second
   */
  const handleResend = async () => {
    try {
      const result = await resendOTP({ email }).unwrap();
      showSnackbar(result?.message, 'success');
    } catch (error) {
      console.log("ERROR in resendOTP: ", error);
    }
    setTimer(30);
    intervalRef.current = setInterval(() => {
      setTimer(timer => (timer - 1));
    }, 1000);
  };

  useEffect(() => {
    if (timer === 0 && intervalRef.current) { clearInterval(intervalRef.current); }
  }, [timer]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) { clearInterval(intervalRef.current); }
    };
  }, []);

  return (
    <Box className="auth-container signup">
      <Card className="card">
        <Box className="header">
          <img src={budgetImg} alt="Logo" width={60} height={60} />
          <CardHeader className='title' title="Verify OTP" subheader={`We've sent a 6-digit verification code to ${email}. Please enter it below to complete signup.`} />
        </Box>
        <CardContent>
          <form noValidate id="otp-verification-form" onSubmit={handleSubmit(handleVerifyOTP)}>
            {/* OTP */}
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="OTP"
                  placeholder="Enter OTP send to you email"
                  size="small"
                  type="number"
                  error={!!errors?.otp}
                  helperText={errors?.otp?.message}
                  fullWidth
                  required
                  autoComplete="off"
                />
              )}
            />

            <Box className="subtext">
              <Typography variant="subtitle2" color="textDisabled">Didn't got the OTP?</Typography>
              <Button size="small" type="button" onClick={handleResend} disabled={timer > 0 || isResendLoading}>
                {timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP'}
              </Button>
            </Box>
            <Button className='submit' type="submit" variant="contained" disabled={isLoading}>
              {isLoading ? <CircularProgress size={24} /> : 'Verify OTP'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  )
};

export default OtpVerification;
