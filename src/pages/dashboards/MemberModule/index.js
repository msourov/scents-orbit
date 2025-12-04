import React, {useEffect, useState} from 'react';
import {
  Card,
  CardContent,
  Avatar,
  Grid,
  Typography,
  Divider,
  Box,
  Button,
} from '@mui/material';

const Profile = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const storedUserData = JSON.parse(localStorage.getItem('user'));
    if (storedUserData) {
      setUserData(storedUserData);
    }
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card
      sx={{
        maxWidth: 700,
        margin: '2rem auto',
        padding: '2rem',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
        borderRadius: '16px',
        backgroundColor: '#f9f9f9',
      }}
    >
      <CardContent>
        <Box textAlign='center' mb={4}>
          <Avatar
            sx={{
              width: 100,
              height: 100,
              margin: '0 auto',
              backgroundColor: '#1976d2',
              fontSize: '2.5rem',
            }}
          >
            {userData?.first_name?.[0]?.toUpperCase() || 'U'}
          </Avatar>
          <Typography variant='h4' mt={2} gutterBottom>
            {userData?.first_name} {userData?.last_name}
          </Typography>
          <Typography variant='subtitle1' color='textSecondary'>
            {userData?.role || 'N/A'}
          </Typography>
        </Box>
        {userData && (
          <Box my={4} display='flex' justifyContent='flex-end'>
            <Button variant='contained' color='primary'>
              Edit Profile
            </Button>
          </Box>
        )}

        <Divider sx={{mb: 4}} />

        {userData ? (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Typography variant='body1' gutterBottom>
                <strong>Email:</strong> {userData.email}
              </Typography>
              <Typography variant='body1' gutterBottom>
                <strong>Phone:</strong> {userData.phone_no || 'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant='body1' gutterBottom>
                <strong>Date of Birth:</strong>{' '}
                {userData.date_of_birth || 'N/A'}
              </Typography>
              <Typography variant='body1' gutterBottom>
                <strong>Last Login:</strong> {formatDate(userData.last_login)}
              </Typography>
            </Grid>
          </Grid>
        ) : (
          <Typography variant='body1' color='textSecondary' textAlign='center'>
            No user data available.
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default Profile;
