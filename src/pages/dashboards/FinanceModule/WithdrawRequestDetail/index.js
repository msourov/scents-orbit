/* eslint-disable react/prop-types */
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Chip,
  Button,
} from '@mui/material';
import {AccountBalanceWallet} from '@mui/icons-material';
import {useNavigate, useParams} from 'react-router-dom';

const WithdrawRequestDetails = ({data}) => {
  const navigate = useNavigate();
  const {id} = useParams(); // Get request ID from URL

  // Find the specific withdrawal request by ID
  const request = data?.data.find((req) => req.id.toString() === id);

  if (!request) {
    return (
      <p className='text-center text-lg text-red-600'>
        Withdraw request not found
      </p>
    );
  }

  return (
    <Box className='border-0'>
      <h1 className='text-center text-lg font-thin text-white rounded-lg bg-gray-400 px-2 py-1 mb-6'>
        Withdraw Request Details
      </h1>

      <Card className='border-gray-200 border bg-gray-50 shadow-sm'>
        <CardContent>
          <Box
            display='flex'
            alignItems='center'
            justifyContent='space-between'
          >
            <Box display='flex' alignItems='center'>
              <Avatar>
                <AccountBalanceWallet />
              </Avatar>
              <Box ml={2}>
                <Typography variant='h6' fontWeight='bold'>
                  Withdraw Request
                </Typography>
                <Typography variant='body2' color='text.secondary'>
                  {request.date_of_request}
                </Typography>
              </Box>
            </Box>
            <Chip
              label={request.status}
              size='small'
              className={`text-white ${
                request.status === 'approved'
                  ? 'bg-green-400'
                  : request.status === 'rejected'
                  ? 'bg-red-500'
                  : 'bg-yellow-400'
              }`}
            />
          </Box>

          {/* User Details */}
          <Box mt={2}>
            <Typography variant='h6' gutterBottom>
              User Information
            </Typography>
            <Typography variant='body2'>
              Name: {request.user.first_name} {request.user.last_name}
            </Typography>
            <Typography variant='body2'>Email: {request.user.email}</Typography>
            <Typography variant='body2'>
              Phone: {request.user.phone_no}
            </Typography>
            <Typography variant='body2'>
              Address: {request.user.shipping_address.address_line},{' '}
              {request.user.shipping_address.city},{' '}
              {request.user.shipping_address.country}
            </Typography>
          </Box>

          {/* Bank Details */}
          <Box mt={2}>
            <Typography variant='h6' gutterBottom>
              Bank Information
            </Typography>
            <Typography variant='body2'>
              Bank Name: {request.bank_details.bank_name}
            </Typography>
            <Typography variant='body2'>
              Branch: {request.bank_details.branch_name}
            </Typography>
            <Typography variant='body2'>
              Account Number: {request.bank_details.account_number}
            </Typography>
            <Typography variant='body2'>
              Routing Number: {request.bank_details.routing_number}
            </Typography>
            <Typography variant='body2'>
              Account Holder: {request.bank_details.account_holder_name}
            </Typography>
          </Box>

          {/* Amount */}
          <Box mt={2}>
            <Typography variant='body1' gutterBottom>
              Amount: <strong>${request.amount}</strong>
            </Typography>
          </Box>

          {/* Actions */}
          <Box mt={3} display='flex' justifyContent='space-between'>
            <Button
              variant='contained'
              color='secondary'
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
            {request.status === 'pending' && (
              <Box className='space-x-2'>
                <Button variant='contained' color='success'>
                  Approve
                </Button>
                <Button variant='contained' color='error'>
                  Reject
                </Button>
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default WithdrawRequestDetails;
