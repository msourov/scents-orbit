import React, {useState} from 'react';
import {
  Typography,
  TextField,
  Grid,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';
import PropTypes from 'prop-types';
import jwtAxios from '@crema/services/auth/jwt-auth';

// eslint-disable-next-line react/prop-types
const KYCForm = ({handleKYCModal}) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const formJson = {
      company_details: {
        name: formData.get('companyName'),
        address: formData.get('companyAddress'),
        email: formData.get('companyEmail'),
        phone_number: formData.get('companyPhoneNumber'),
      },
      trade_license_no: formData.get('tradeLicenseNo'),
      expiry_date: formData.get('expiryDate'),
      bank_details: {
        account_holder_name: formData.get('accountHolderName'),
        account_number: formData.get('accountNumber'),
        routing_number: formData.get('routingNumber'),
        bank_name: formData.get('bankName'),
        branch_name: formData.get('branchName'),
      },
      shipping_address: {
        address_line: formData.get('addressLine'),
        city: formData.get('city'),
        country: formData.get('country'),
      },
    };
    try {
      const response = await jwtAxios.post('/user-api/kyc-form/', formJson);
      console.log(response);
      if (response.status === 200) {
        setSnackbarMessage(response.data.message);
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
      }
    } catch (error) {
      setSnackbarMessage(error?.response?.data?.message);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      handleKYCModal();
      setSnackbarOpen(false);
    }
    // onSubmit(formJson);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <div>
      <div style={{margin: '20px'}}>
        <Typography variant='h4'>KYC Form</Typography>
      </div>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='companyName'
              name='companyName'
              label='Company Name'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='companyAddress'
              name='companyAddress'
              label='Company Address'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='companyEmail'
              name='companyEmail'
              label='Company Email'
              type='email'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='companyPhoneNumber'
              name='companyPhoneNumber'
              label='Company Phone Number'
              type='tel'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='tradeLicenseNo'
              name='tradeLicenseNo'
              label='Trade License No'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='expiryDate'
              name='expiryDate'
              label='Expiry Date'
              type='date'
              required
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='accountHolderName'
              name='accountHolderName'
              label='Account Holder Name'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='accountNumber'
              name='accountNumber'
              label='Account Number'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='routingNumber'
              name='routingNumber'
              label='Routing Number'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='bankName'
              name='bankName'
              label='Bank Name'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='branchName'
              name='branchName'
              label='Branch Name'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='addressLine'
              name='addressLine'
              label='Address Line'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField fullWidth id='city' name='city' label='City' required />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='country'
              name='country'
              label='Country'
              required
            />
          </Grid>
          {/* <Grid item xs={12}>
            <TextField
              fullWidth
              id='shippingAddress'
              name='shippingAddress'
              label='Shipping Address'
              multiline
              rows={4}
              required
            />
          </Grid> */}
          <br />
          <Grid item xs={12}>
            <Button type='submit' variant='contained' color='primary'>
              Submit Form
            </Button>
          </Grid>
        </Grid>
      </form>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          sx={{width: '100%'}}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

KYCForm.propTypes = {
  onSubmit: PropTypes.func.isRequired, // Prop validation for onSubmit function
};

export default KYCForm;
