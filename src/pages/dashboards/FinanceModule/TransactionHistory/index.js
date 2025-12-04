/* eslint-disable react/prop-types */
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Chip,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {AccountBalanceWallet} from '@mui/icons-material';
import {useNavigate} from 'react-router-dom';

const TransactionHistory = ({
  value,
  adminTabValue,
  trTypeFilterOption,
  setTrTypeFilterOption,
  statusFilterOption,
  setStatusFilterOption,
  isLoading,
  data,
}) => {
  const navigate = useNavigate();

  const sortedTransactions = data?.data
    ? [...data.data].sort(
        (a, b) =>
          new Date(b.date_of_transaction) - new Date(a.date_of_transaction),
      )
    : [];

  return (
    <div>
      {/* {value === index && ( */}
      <Box className='border-0'>
        <Box className='flex justify-between items-center'>
          <h1 className='text-center text-lg font-thin text-white rounded-lg bg-gray-400 px-2 py-1 mb-6'>
            {adminTabValue === 0
              ? 'Personal Transactions'
              : 'All Transactions (Admin)'}
          </h1>
          <Box className='space-x-2'>
            {/* Transaction Type Filter */}
            <FormControl className='w-[120px] p-0' size='small'>
              <InputLabel>Tr Type</InputLabel>
              <Select
                value={trTypeFilterOption}
                onChange={(e) => setTrTypeFilterOption(e.target.value)}
                label='Tr Type'
              >
                <MenuItem value='all'>All</MenuItem>
                {[
                  {value: 'deposit', label: 'Deposit'},
                  {value: 'withdrawal', label: 'Withdrawal'},
                  {value: 'refund', label: 'Refund'},
                  {value: 'payment_in', label: 'Payment In'},
                  {value: 'payment_out', label: 'Payment Out'},
                  {value: 'commission', label: 'Commission'},
                ].map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Status Filter */}
            <FormControl className='w-[120px] p-0' size='small'>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilterOption}
                onChange={(e) => setStatusFilterOption(e.target.value)}
                label='Status'
              >
                <MenuItem value='all'>All</MenuItem>
                <MenuItem value='pending'>Pending</MenuItem>
                <MenuItem value='approved'>Approved</MenuItem>
                <MenuItem value='rejected'>Rejected</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        <Box>
          {!isLoading && sortedTransactions.length === 0 ? (
            <p className='text-center text-lg text-yellow-600'>No data found</p>
          ) : (
            sortedTransactions.map((transaction) => (
              <Card
                key={transaction.id}
                className='mb-4 border-gray-200 border bg-gray-50 shadow-sm'
              >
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
                          {transaction.transaction_type}
                        </Typography>
                        <Typography variant='body2' color='text.secondary'>
                          {transaction.date_of_deposit}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={transaction.status}
                      size='small'
                      className={`text-white ${
                        transaction.status === 'approved'
                          ? 'bg-green-400'
                          : transaction.status === 'rejected'
                          ? 'bg-red-500'
                          : 'bg-yellow-400'
                      }`}
                    />
                  </Box>

                  <Box mt={2}>
                    <Typography variant='body1' gutterBottom>
                      Amount: <strong>${transaction.amount}</strong>
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                      Payment Method:{' '}
                      {transaction.payment_method.split('_').join(' ')}
                    </Typography>
                  </Box>

                  <Box
                    mt={2}
                    display='flex'
                    justifyContent='space-between'
                    alignItems='center'
                  >
                    <Box className='space-x-2'>
                      <Button
                        variant='outlined'
                        color='primary'
                        size='small'
                        onClick={() =>
                          navigate(
                            `/dashboards/wallet/transactions/${transaction.transaction_id}`,
                          )
                        }
                      >
                        Show Details
                      </Button>
                      <Button
                        variant='outlined'
                        color='primary'
                        href={transaction.document_photo_url}
                        target='_blank'
                        size='small'
                      >
                        View Receipt
                      </Button>
                    </Box>
                    <Typography variant='caption' color='text.secondary'>
                      Ref: {transaction.receipt_reference_no}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))
          )}
        </Box>
      </Box>
    </div>
  );
};

export default TransactionHistory;
