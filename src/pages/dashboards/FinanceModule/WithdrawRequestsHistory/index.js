/* eslint-disable react/prop-types */
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Chip,
  Button,
  Modal,
  Fade,
  Divider,
  IconButton,
} from '@mui/material';
import {
  AccountBalanceWallet,
  Close,
  Info,
  AccountBalance,
  Person,
  Email,
  Phone,
} from '@mui/icons-material';
import {useState} from 'react';
import {
  useApproveWithdrawRequestMutation,
  useGetWithdrawDetailsQuery,
  useRejectWithdrawRequestMutation,
} from 'redux/rtkQuery/api/walletSlice';

const WithdrawRequests = ({isAdmin, isLoading, data}) => {
  const [open, setOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const {
    data: wdRequestDetail,
    isLoading: wdDetailLoading,
    error: wdError,
  } = useGetWithdrawDetailsQuery(selectedRequest, {
    skip: !selectedRequest,
  });

  const [
    approveWithdrawRequest,
    {isLoading: approveWdLoading, error: approveWdError},
  ] = useApproveWithdrawRequestMutation();

  const [
    rejectWithdrawRequest,
    {isLoading: rejectWdLoading, error: rejectWdError},
  ] = useRejectWithdrawRequestMutation();

  const handleOpen = (id) => {
    console.log(id);
    setSelectedRequest(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedRequest(null);
  };

  const handleWdRequestApprove = async (id) => {
    console.log(id);
    try {
      const response = await approveWithdrawRequest(id).unwrap();
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  const handleWdRequestReject = async (id) => {
    try {
      const response = await rejectWithdrawRequest(id).unwrap();
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  const StatusBadge = ({status}) => (
    <Chip
      label={status.toUpperCase()}
      size='small'
      className={`text-xs font-bold px-2 py-1 rounded-full ${
        status === 'approved'
          ? 'bg-green-100 text-green-800'
          : status === 'rejected'
          ? 'bg-red-100 text-red-800'
          : 'bg-amber-100 text-amber-800'
      }`}
      icon={
        <Info
          fontSize='small'
          className={
            status === 'approved'
              ? 'text-green-500'
              : status === 'rejected'
              ? 'text-red-500'
              : 'text-amber-500'
          }
        />
      }
    />
  );

  console.log(data);

  return (
    <Box className='px-4 py-6 bg-gray-50 rounded-xl'>
      <Box className='flex items-center justify-between mb-8'>
        <Typography variant='h5' className='font-bold text-gray-800'>
          Withdrawal Requests
          <span className='ml-2 text-gray-500 font-normal'>
            ({data?.data?.length || 0})
          </span>
        </Typography>
      </Box>

      <Box className='space-y-4'>
        {!isLoading && data?.data.length === 0 ? (
          <Box className='text-center p-8 bg-white rounded-lg border border-dashed border-gray-300'>
            <AccountBalanceWallet className='text-gray-400 text-4xl mb-4' />
            <Typography className='text-gray-500'>
              No withdrawal requests found
            </Typography>
          </Box>
        ) : (
          data?.data.map((request) => (
            <Card
              key={request.id}
              className='group relative bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow'
            >
              <CardContent className='p-6'>
                <Box className='flex items-start justify-between'>
                  <Box className='flex items-start space-x-4'>
                    <Avatar className='bg-blue-50 text-blue-600'>
                      <AccountBalanceWallet />
                    </Avatar>
                    <Box>
                      <Typography
                        variant='h6'
                        className='font-semibold text-gray-800'
                      >
                        ${request.amount}
                        <span className='ml-2 text-sm font-normal text-gray-500'>
                          •{' '}
                          {new Date(
                            request.date_of_request,
                          ).toLocaleDateString()}
                        </span>
                      </Typography>
                      <Typography variant='body2' className='text-gray-600'>
                        {request.bank_details.bank_name}
                      </Typography>
                    </Box>
                  </Box>
                  <StatusBadge status={request.status} />
                </Box>

                <Box className='mt-4 grid grid-cols-2 gap-4 text-sm'>
                  <div className='space-y-1'>
                    <Typography className='text-gray-500'>
                      Account Holder
                    </Typography>
                    <Typography className='font-medium text-gray-800'>
                      {request.bank_details.account_holder_name}
                    </Typography>
                  </div>
                  <div className='space-y-1'>
                    <Typography className='text-gray-500'>
                      Account Number
                    </Typography>
                    <Typography className='font-medium text-gray-800'>
                      •••• {request.bank_details.account_number.slice(-4)}
                    </Typography>
                  </div>
                </Box>

                <Button
                  variant='outlined'
                  className='mt-4 text-sm font-medium text-blue-600 hover:bg-blue-50'
                  size='small'
                  onClick={() => handleOpen(request.id)}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </Box>

      {/* Details Modal */}
      <Modal open={open} onClose={handleClose}>
        {/* <Fade in={open}> */}
        <Box className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden'>
          {wdRequestDetail?.data && (
            <Box className='p-6 space-y-6'>
              {/* Status & Amount */}
              <Box className='flex items-center justify-between p-4 bg-gray-50 rounded-lg'>
                <Typography variant='h5' className='font-bold text-gray-800'>
                  ${wdRequestDetail?.data.amount}
                </Typography>
                <StatusBadge status={wdRequestDetail?.data.status} />
              </Box>

              {/* Bank Details */}
              <Box className='space-y-4'>
                <div className='flex items-center space-x-2'>
                  <AccountBalance className='text-gray-400' />
                  <Typography
                    variant='subtitle1'
                    className='font-semibold text-gray-700'
                  >
                    Bank Information
                  </Typography>
                </div>
                <Divider />
                <Box className='grid grid-cols-2 gap-4 text-sm'>
                  <DetailItem
                    label='Bank Name'
                    value={wdRequestDetail?.data.bank_details.bank_name}
                  />
                  <DetailItem
                    label='Branch'
                    value={wdRequestDetail?.data.bank_details.branch_name}
                  />
                  <DetailItem
                    label='Account Holder'
                    value={
                      wdRequestDetail?.data.bank_details.account_holder_name
                    }
                  />
                  <DetailItem
                    label='Account Number'
                    value={`•••• ${wdRequestDetail?.data.bank_details.account_number.slice(
                      -4,
                    )}`}
                  />
                  <DetailItem
                    label='Routing Number'
                    value={wdRequestDetail?.data.bank_details.routing_number}
                  />
                </Box>
              </Box>

              {/* User Details */}
              <Box className='space-y-4'>
                <div className='flex items-center space-x-2'>
                  <Person className='text-gray-400' />
                  <Typography
                    variant='subtitle1'
                    className='font-semibold text-gray-700'
                  >
                    User Information
                  </Typography>
                </div>
                <Divider />
                <Box className='grid grid-cols-2 gap-4 text-sm'>
                  <DetailItem
                    label='Name'
                    value={`${wdRequestDetail?.data.user.first_name} ${wdRequestDetail?.data.user.last_name}`}
                  />
                  <DetailItem
                    label='Email'
                    value={wdRequestDetail?.data.user.email}
                    icon={<Email className='text-gray-400' />}
                  />
                  <DetailItem
                    label='Phone'
                    value={wdRequestDetail?.data.user.phone_no}
                    icon={<Phone className='text-gray-400' />}
                  />
                </Box>
              </Box>
              {wdRequestDetail?.data.status === 'pending' && isAdmin ? (
                <Box className='flex justify-end gap-2'>
                  <Button
                    variant='contained'
                    className='text-white bg-green-500'
                    onClick={() =>
                      handleWdRequestApprove(wdRequestDetail?.data?.id)
                    }
                    disabled={approveWdLoading || rejectWdLoading}
                  >
                    {approveWdLoading ? '...' : 'Approve'}
                  </Button>
                  <Button
                    variant='contained'
                    color='error'
                    onClick={() =>
                      handleWdRequestReject(wdRequestDetail?.data?.id)
                    }
                    disabled={approveWdLoading || rejectWdLoading}
                  >
                    {rejectWdLoading ? '...' : 'Reject'}
                    Reject
                  </Button>
                </Box>
              ) : (
                <Button
                  fullWidth
                  variant='contained'
                  className='mt-4 bg-blue-600 hover:bg-blue-700'
                  onClick={handleClose}
                >
                  Close Details
                </Button>
              )}
            </Box>
          )}
        </Box>
        {/* </Fade> */}
      </Modal>
    </Box>
  );
};

const DetailItem = ({label, value, icon}) => (
  <div className='flex items-center space-x-2'>
    {icon && <span className='text-gray-400'>{icon}</span>}
    <div className='flex-1'>
      <Typography className='text-gray-500 text-sm'>{label}</Typography>
      <Typography className='font-medium text-gray-800'>{value}</Typography>
    </div>
  </div>
);

export default WithdrawRequests;
