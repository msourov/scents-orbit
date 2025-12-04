import React, {useState, useEffect} from 'react';
import {Typography, TextField, Button, Box} from '@mui/material';
import AppCard from '@crema/core/AppCard';
import SnackbarAlert from '../../../common/SuccessSnackbar'; // Import the Snackbar component

import {useAuthMethod} from '@crema/utility/AuthHooks';
import {
  useCheckEmailVerifiedQuery,
  useResendOTPMutation,
  useVerifyOTPMutation,
} from 'redux/rtkQuery/api/userSlice';

// eslint-disable-next-line react/prop-types
const EmailVerificationStatus = ({checkEmailVerified}) => {
  const [otpVerified, setOtpVerified] = useState(false);
  const [resendOtp, setResendOtp] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const {logout} = useAuthMethod();

  // Get user email from localStorage
  const userEmail = JSON.parse(localStorage.getItem('user'))?.email;

  // Queries and Mutations
  const {
    data: emailVerificationData,
    isLoading,
    error,
  } = useCheckEmailVerifiedQuery(userEmail, {
    skip: !userEmail, // Skip query if userEmail is not available
  });

  const [verifyOTP] = useVerifyOTPMutation();
  const [resendOTP] = useResendOTPMutation();

  // Handle email verification status
  useEffect(() => {
    if (emailVerificationData) {
      const isVerified = emailVerificationData?.verified;
      checkEmailVerified(isVerified);
    }
    if (error?.status === 401) {
      logout();
    }
  }, [emailVerificationData, error, checkEmailVerified, logout]);

  const handleVerifyOTP = async (otpValue) => {
    try {
      const response = await verifyOTP({
        email: userEmail,
        otp_code: otpValue,
      }).unwrap();
      setOtpVerified(response?.verified);
      setSnackbarSeverity('success');
      setSnackbarMessage(response?.message || 'OTP verified successfully');
      setSnackbarOpen(true);
      localStorage.removeItem('signupFormData');
    } catch (err) {
      setSnackbarSeverity('error');
      setSnackbarMessage(err?.data?.message || 'Failed to verify OTP');
      setSnackbarOpen(true);
      if (err?.status === 400) {
        setResendOtp(true);
      } else if (err?.status === 401) {
        logout();
      }
    }
  };

  const handleReSendOTP = async () => {
    try {
      const response = await resendOTP({email: userEmail}).unwrap();
      setSnackbarSeverity('success');
      setSnackbarMessage(response?.message || 'OTP resent successfully');
      setSnackbarOpen(true);
    } catch (err) {
      setSnackbarSeverity('error');
      setSnackbarMessage(err?.data?.message || 'Failed to resend OTP');
      setSnackbarOpen(true);
    }
  };

  const handleButtonClick = () => {
    if (userEmail) {
      if (resendOtp) {
        setResendOtp(false);
        handleReSendOTP();
        return;
      }
      const otpValue = document.getElementById('otp').value;
      handleVerifyOTP(otpValue);
    } else {
      console.error('User email not found in localStorage');
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  if (isLoading) {
    return (
      <Box
        display='flex'
        justifyContent='center'
        alignItems='center'
        height='50%'
      >
        Loading...
      </Box>
    );
  }

  return (
    <AppCard>
      <Typography variant='subtitle1'>
        <span>
          {emailVerificationData?.verified ? (
            <Typography fontWeight={800}>Email Verified</Typography>
          ) : (
            <Box>
              <Typography>
                {!resendOtp
                  ? 'Email is not verified. Please check your email:'
                  : 'OTP sent again.'}
              </Typography>
              {!resendOtp && (
                <>
                  <TextField
                    variant='outlined'
                    margin='normal'
                    fullWidth
                    id='otp'
                    label='Enter OTP'
                    name='otp'
                    autoComplete='otp'
                    autoFocus
                  />
                </>
              )}
              <Button
                variant='contained'
                color='primary'
                onClick={handleButtonClick}
                disabled={otpVerified}
                style={{marginTop: '0.75rem'}}
              >
                {resendOtp ? 'Resend OTP' : 'Submit OTP'}
              </Button>
            </Box>
          )}
        </span>
      </Typography>

      <SnackbarAlert
        open={snackbarOpen}
        severity={snackbarSeverity}
        message={snackbarMessage}
        onClose={handleCloseSnackbar}
      />
    </AppCard>
  );
};

export default EmailVerificationStatus;
