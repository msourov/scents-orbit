import React from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {
  useApproveDepositMutation,
  useGetTransactionDetailsQuery,
  useRejectDepositMutation,
} from 'redux/rtkQuery/api/walletSlice';
import {
  Box,
  Typography,
  Avatar,
  Card,
  CardContent,
  Button,
  CircularProgress,
  Divider,
  Grid,
} from '@mui/material';
import {styled} from '@mui/system';
import PropTypes from 'prop-types';

const TransactionDetail = () => {
  const {id} = useParams();
  const {data, error, isLoading} = useGetTransactionDetailsQuery(id);
  const [approveDeposit, {isLoading: approveLoading, error: approveError}] =
    useApproveDepositMutation();
  const [rejectDeposit, {isLoading: rejectLoading, error: rejectError}] =
    useRejectDepositMutation();
  const navigate = useNavigate();
  const isAdmin = JSON.parse(localStorage.getItem('user'))?.role === 'admin';

  if (isLoading) {
    return (
      <LoadingContainer>
        <CircularProgress color='primary' size={30} />
        <Typography variant='h6' color='textSecondary'>
          Loading transaction details...
        </Typography>
      </LoadingContainer>
    );
  }

  if (error) {
    return (
      <ErrorContainer>
        <Typography variant='h4' color='error' textAlign='center'>
          Failed to load transaction details. Please try again.
        </Typography>
      </ErrorContainer>
    );
  }

  const transaction = data?.data;

  const handleApproveDeposit = async () => {
    const response = await approveDeposit(transaction.transaction_id);
    if (response.data.status === 200) navigate(-1);
  };

  const handleRejectDeposit = async () => {
    const response = await rejectDeposit(transaction.transaction_id);
    if (response.data.status === 200) navigate(-1);
  };

  console.log(isAdmin);

  return (
    <Box sx={{maxWidth: '1200px', margin: 'auto', padding: 4}}>
      <HeaderContainer>
        <Typography
          variant='h4'
          gutterBottom
          color='primary'
          sx={{fontWeight: 'bold'}}
        >
          Transaction Details
        </Typography>
        {isAdmin && (
          <ActionButtons>
            <Button
              variant='contained'
              color='success'
              size='small'
              sx={{
                backgroundColor: '#d4edda',
                color: '#155724',
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: '#c3e6cb',
                },
              }}
              disabled={approveLoading || rejectLoading}
              onClick={handleApproveDeposit}
            >
              Approve
            </Button>
            <Button
              variant='contained'
              color='error'
              size='small'
              sx={{
                backgroundColor: '#f8d7da',
                color: '#721c24',
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: '#f5c6cb',
                },
              }}
              disabled={approveLoading || rejectLoading}
              onClick={handleRejectDeposit}
            >
              Reject
            </Button>
          </ActionButtons>
        )}
      </HeaderContainer>

      <Grid container spacing={4} sx={{marginTop: 2}}>
        {/* Transaction Overview */}
        <Grid item xs={12} md={6}>
          <StyledCard>
            <CardContent>
              <SectionTitle>Transaction Overview</SectionTitle>
              <Divider sx={{marginBottom: 2}} />
              <DetailGrid>
                <DetailItem
                  label='Transaction ID'
                  value={transaction.transaction_id}
                />
                <DetailItem
                  label='Date'
                  value={new Date(
                    transaction.date_of_transaction,
                  ).toLocaleDateString()}
                />
                <DetailItem label='Amount' value={`$${transaction.amount}`} />
                <DetailItem label='Status' value={transaction.status} />
                <DetailItem label='Type' value={transaction.transaction_type} />
                <DetailItem
                  label='Payment Method'
                  value={transaction.payment_method}
                />
                <DetailItem
                  label='Receipt Ref No'
                  value={transaction.receipt_reference_no}
                />
              </DetailGrid>
            </CardContent>
          </StyledCard>
        </Grid>

        {/* User Information */}
        <Grid item xs={12} md={6}>
          <StyledCard>
            <CardContent>
              <SectionTitle>User Information</SectionTitle>
              <Divider sx={{marginBottom: 2}} />
              <DetailGrid>
                <DetailItem
                  label='Name'
                  value={`${transaction.user.first_name} ${transaction.user.last_name}`}
                />
                <DetailItem label='Email' value={transaction.user.email} />
                <DetailItem label='Phone' value={transaction.user.phone_no} />
                <DetailItem
                  label='Address'
                  value={`${transaction.user.shipping_address.address_line}, ${transaction.user.shipping_address.city}, ${transaction.user.shipping_address.country}`}
                />
              </DetailGrid>
              <AvatarContainer>
                <Avatar
                  alt={transaction.user.first_name}
                  src={
                    transaction.user.user_profile_img ||
                    'https://via.placeholder.com/150'
                  }
                  sx={{width: 120, height: 120, border: '4px solid #1976d2'}}
                />
              </AvatarContainer>
            </CardContent>
          </StyledCard>
        </Grid>
      </Grid>
    </Box>
  );
};

const LoadingContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '80vh',
  gap: '1rem',
}));

const ErrorContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '80vh',
}));

const HeaderContainer = styled(Box)(({theme}) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: theme.spacing(2),
}));

const StyledCard = styled(Card)(({theme}) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  boxShadow: theme.shadows[2],
}));

const SectionTitle = styled(Typography)(({theme}) => ({
  fontWeight: 'bold',
  fontSize: '1.5rem',
  marginBottom: theme.spacing(2),
}));

const DetailGrid = styled(Box)(() => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '1.5rem',
}));

const AvatarContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'center',
  marginTop: '1rem',
}));

const ActionButtons = styled(Box)(({theme}) => ({
  display: 'flex',
  gap: theme.spacing(2),
}));

const DetailItem = ({label, value}) => (
  <Box>
    <Typography variant='subtitle1' sx={{fontWeight: 'bold', color: '#1976d2'}}>
      {label}
    </Typography>
    <Typography variant='body1' sx={{color: '#333'}}>
      {value}
    </Typography>
  </Box>
);

DetailItem.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

export default TransactionDetail;
