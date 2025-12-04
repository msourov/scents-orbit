import React from 'react';
import {Typography, TextField, Grid, Button} from '@mui/material';
import PropTypes from 'prop-types';

const CustomerKycForm = ({onSubmit}) => {
  const handleSubmit = (event) => {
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
      shipping_address: formData.get('shippingAddress'),
    };
    onSubmit(formJson);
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
              label='Name'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='companyEmail'
              name='companyEmail'
              label='Email'
              type='email'
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              id='companyPhoneNumber'
              name='companyPhoneNumber'
              label='Phone Number'
              type='tel'
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              id='shippingAddress'
              name='shippingAddress'
              label='Shipping Address'
              multiline
              rows={4}
              required
            />
          </Grid>
          <br />
          <Grid item xs={12}>
            <Button type='submit' variant='contained' color='primary'>
              Submit Form
            </Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
};

CustomerKycForm.propTypes = {
  onSubmit: PropTypes.func.isRequired, // Prop validation for onSubmit function
};

export default CustomerKycForm;
