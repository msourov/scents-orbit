import React, {useState} from 'react';
import {useParams} from 'react-router-dom';
import {Typography, Button} from '@mui/material';
import AppCard from '@crema/core/AppCard';
import {GoHeart} from 'react-icons/go';
import sendRequest from 'pages/common/common';
import SnackbarAlert from 'pages/common/SuccessSnackbar'; // Import the SnackbarAlert component

export default function MemberDetails() {
  const {id} = useParams();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const acceptKyc = async (controlId) => {
    try {
      const url = `${process.env.REACT_APP_BASE_URL}/user-api/accept-kyc/?Control_id=${controlId}`;
      const response = await sendRequest('post', url);

      if (response?.status === 200) {
        // Show success message
        showSnackbar('success', 'KYC accepted successfully');
      } else {
        throw new Error(response.message || 'Failed to accept KYC');
      }
    } catch (error) {
      // Show error message
      showSnackbar('error', 'Error accepting KYC');
    }
  };

  const showSnackbar = (severity, message) => {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <div>
      <SnackbarAlert
        open={snackbarOpen}
        severity={snackbarSeverity}
        message={snackbarMessage}
        onClose={handleCloseSnackbar}
      />

      <AppCard>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <Typography variant='h3' mb={5}>
            User Details :
          </Typography>
          <Button
            variant='outlined'
            color='primary'
            onClick={() => acceptKyc(id)}
            sx={{margin: '5px'}}
          >
            <GoHeart style={{color: 'lightblue', marginRight: '5px'}} />{' '}
            {'Activate Membership'}
          </Button>
        </div>
        <br />
        <hr />
        <div id='printable-content'>Details</div>
      </AppCard>
    </div>
  );
}
