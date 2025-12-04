import {AccountBalanceWallet} from '@mui/icons-material';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Modal,
  Select,
  Skeleton,
  Snackbar,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import {useEffect, useState} from 'react';
import {
  useGetBalanceQuery,
  useGetTransactionHistoryQuery,
  useGetWithdrawRequestsQuery,
  useWithdrawMutation,
} from 'redux/rtkQuery/api/walletSlice';
import DepositModal from './MakeDeposit/DepositModal';
import BankDeposit from './MakeDeposit/BankDeposit';
import UploadReceipt from './MakeDeposit/UploadReceipt';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import TransactionHistory from './TransactionHistory';
import WithdrawRequests from './WithdrawRequestsHistory';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

const Wallet = () => {
  const [modalStep, setModalStep] = useState(0);
  const [selectedDepositType, setSelectedDepositType] = useState('');
  const [selectedBankType, setSelectedBankType] = useState('');
  const [responseMessage, setResponseMessage] = useState({
    type: '',
    message: '',
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [statusFilterOption, setStatusFilterOption] = useState('all');
  const [trTypeFilterOption, setTrTypeFilterOption] = useState('all');
  const [adminTabValue, setAdminTabValue] = useState('2');
  const [pageTabValue, setPageTabValue] = useState('0');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCustomer, setIsCustomer] = useState(false);
  const [wdModalOpen, setWdModalOpen] = useState(false);
  const [amount, setAmount] = useState(null);

  const {data, isLoading, error} = useGetTransactionHistoryQuery(
    `?${statusFilterOption !== 'all' ? `status=${statusFilterOption}` : ''}${
      trTypeFilterOption !== 'all'
        ? `${
            statusFilterOption !== 'all' ? '&' : ''
          }transaction_type=${trTypeFilterOption}`
        : ''
    }`,
  );

  const {
    data: withdrawRequestData,
    isLoading: wdHistoryLoading,
    error: wdError,
  } = useGetWithdrawRequestsQuery();

  const {
    data: balance,
    isLoading: balanceLoading,
    error: balanceError,
  } = useGetBalanceQuery();

  const [withdraw, {isLoading: withdrawLoading, error: withdrawError}] =
    useWithdrawMutation();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    setIsAdmin(storedUser?.role === 'admin');
    setIsCustomer(storedUser?.is_customer);
  }, []);

  const [value, setValue] = useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleClose = () => {
    setModalStep(0);
  };

  const handleNextStep = () => {
    setModalStep((prev) => prev + 1);
  };

  const handlePreviousStep = () => {
    setModalStep((prev) => prev - 1);
  };

  const selectedDepositValue = (value) => {
    setSelectedDepositType(value);
  };
  const selectedBankValue = (value) => {
    setSelectedBankType(value);
  };

  const handlePageTabChange = (event, newValue) => {
    setPageTabValue(newValue);
  };

  const handleAdminTabChange = (event, newValue) => {
    setAdminTabValue(newValue);
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    if (!amount) return;

    try {
      const response = await withdraw(amount).unwrap();
      setSnackbarMessage(response?.message || 'Withdrawal successful!');
      setSnackbarSeverity('success');
    } catch (error) {
      console.log(error);
      setSnackbarMessage(error.data.message || 'Withdrawal failed. Try again.');
      setSnackbarSeverity('error');
    } finally {
      setSnackbarOpen(true);
      setWdModalOpen(false);
      setAmount('');
    }
  };

  if (isLoading) {
    return (
      <>
        {[...Array(4)].map((_, index) => (
          <Card className='mb-4' key={index}>
            <CardContent>
              <Box
                display='flex'
                alignItems='center'
                justifyContent='space-between'
              >
                <Box display='flex' alignItems='center'>
                  <Skeleton variant='circular' width={40} height={40} />
                  <Box ml={2}>
                    <Skeleton variant='text' width={120} />
                    <Skeleton variant='text' width={80} />
                  </Box>
                </Box>
                <Skeleton variant='rounded' width={80} height={30} />
              </Box>

              <Box mt={2}>
                <Skeleton variant='text' width={140} />
                <Skeleton variant='text' width={100} />
              </Box>

              <Box
                mt={2}
                display='flex'
                justifyContent='space-between'
                alignItems='center'
              >
                <Skeleton variant='rectangular' width={100} height={30} />
                <Skeleton variant='text' width={80} />
              </Box>
            </CardContent>
          </Card>
        ))}
      </>
    );
  }

  console.log(snackbarMessage);

  if (error) {
    return (
      <Box className='bg-red-200 p-4 rounded-md text-center'>
        <Typography variant='h6' color='error'>
          Something went wrong: {error.message || 'Please try again later.'}
        </Typography>
      </Box>
    );
  }

  return (
    <div className='font-serif space-y-6'>
      <Box className='bg-blue-500 w-full px-10 py-6 rounded-md flex justify-between items-center drop-shadow-md'>
        <div className='space-y-6 p-4 border '>
          <h1 className='text-xl font-medium text-white text-center border-b-2'>
            Balance
          </h1>
          <div className='flex space-x-4'>
            <h1 className='text-lg font-medium text-white '>
              Main{' '}
              <span className='bg-white text-black font-thin font-sans py-1 px-4 drop-shadow-lg rounded-lg'>
                {balanceLoading ? (
                  <CircularProgress
                    size='30px'
                    className='self-center my-auto'
                  />
                ) : (
                  balance?.data?.main_balance
                )}
              </span>
            </h1>
            <h1 className='text-lg font-medium text-white '>
              Pending{' '}
              <span className='bg-white text-black font-thin font-sans py-1 px-4 drop-shadow-lg rounded-lg'>
                {balanceLoading ? (
                  <CircularProgress
                    size='30px'
                    className='self-center my-auto'
                  />
                ) : (
                  balance?.data?.pending_balance
                )}
              </span>
            </h1>
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          {isCustomer && (
            <Button
              className='bg-white hover:bg-blue-200 hover:text-blue-500'
              onClick={() => setModalStep(1)}
            >
              Add deposit
            </Button>
          )}

          <Button
            variant='outlined'
            className='text-white hover:bg-orange-200 hover:text-orange-600 bg-orange-500'
            onClick={() => setWdModalOpen(true)}
          >
            Withdraw
          </Button>
        </div>
      </Box>
      {/* <Box sx={{width: '100%', typography: 'body1'}}>
        <TabContext value={value}>
          <Box sx={{borderBottom: 1, borderColor: 'divider'}}>
            <TabList onChange={handleChange} aria-label='lab API tabs example'>
              <Tab label='Item One' value='1' />
              <Tab label='Item Two' value='2' />
              <Tab label='Item Three' value='3' />
            </TabList>
          </Box>
          <TabPanel value='1'>Item One</TabPanel>
          <TabPanel value='2'>Item Two</TabPanel>
          <TabPanel value='3'>Item Three</TabPanel>
        </TabContext>
      </Box> */}
      <div className='flex bg-white p-4 border border-blue-300'>
        <TabContext value={pageTabValue}>
          <TabList
            orientation='vertical'
            value={pageTabValue}
            onChange={handlePageTabChange}
            indicatorColor='primary'
            textColor='primary'
            centered
            variant='fullWidth'
            className='w-[200px]'
          >
            <Tab label='Transaction History' value='0' />
            <Tab label='Withdraw History' value='1' />
          </TabList>

          <TabPanel value='0' className='w-full'>
            <Box className='rounded-lg border py-2 px-2 shadow-sm'>
              <TabContext value={adminTabValue}>
                <TabList
                  value={adminTabValue}
                  onChange={handleAdminTabChange}
                  indicatorColor='primary'
                  textColor='primary'
                  centered
                  className='mb-4 rounded-md py-2 shadow-md bg-gray-100'
                >
                  <Tab label='All Transactions' value='2' />
                  <Tab label='Personal Transactions' value='3' />
                </TabList>
                <TabPanel value='2'>
                  <TransactionHistory
                    value={pageTabValue}
                    adminTabValue={adminTabValue}
                    trTypeFilterOption={trTypeFilterOption}
                    setTrTypeFilterOption={setTrTypeFilterOption}
                    statusFilterOption={statusFilterOption}
                    setStatusFilterOption={setStatusFilterOption}
                    isLoading={isLoading}
                    data={data}
                  />
                </TabPanel>
                <TabPanel value='3'>
                  <p className='text-gray-500 text-center font-semibold text-xl'>
                    No data found
                  </p>
                </TabPanel>
              </TabContext>
            </Box>
          </TabPanel>
          <TabPanel value='1' className='w-full'>
            <WithdrawRequests
              isAdmin={isAdmin}
              isLoading={isLoading}
              data={withdrawRequestData}
            />
          </TabPanel>
        </TabContext>
      </div>

      <Modal
        open={modalStep === 1}
        onClose={handleClose}
        aria-labelledby='parent-modal-title'
        aria-describedby='parent-modal-description'
      >
        <Box sx={{...style}}>
          <DepositModal
            onNext={handleNextStep}
            onClose={handleClose}
            selectedDepositValue={selectedDepositValue}
          />
        </Box>
      </Modal>
      <Modal
        open={modalStep === 2 && selectedDepositType === 'bank'}
        onClose={handleClose}
        aria-labelledby='parent-modal-title'
        aria-describedby='parent-modal-description'
      >
        <Box sx={{...style}}>
          <BankDeposit
            onNext={handleNextStep}
            onPrev={handlePreviousStep}
            onClose={handleClose}
            selectedBankValue={selectedBankValue}
          />
        </Box>
      </Modal>
      <Modal
        open={modalStep === 3 && selectedBankType === 'depositSlip'}
        onClose={handleClose}
        aria-labelledby='parent-modal-title'
        aria-describedby='parent-modal-description'
      >
        <Box sx={{...style}} className='w-[80%] lg:w-[60%] xl:w-[50%]'>
          <UploadReceipt
            onPrev={handlePreviousStep}
            onClose={handleClose}
            setModalStep={setModalStep}
            setSnackbarMessage={setSnackbarMessage}
            setSnackbarOpen={setSnackbarOpen}
            setSnackbarSeverity={setSnackbarSeverity}
          />
        </Box>
      </Modal>

      <Modal
        open={wdModalOpen}
        onClose={() => setWdModalOpen(false)}
        aria-labelledby='parent-modal-title'
        aria-describedby='parent-modal-description'
        className='flex justify-center items-center'
      >
        <Box
          sx={{p: 4, bgcolor: 'background.paper', borderRadius: 2}}
          className='flex flex-col w-[360px] py-12 px-8'
        >
          <form onSubmit={handleWithdraw}>
            <TextField
              id='outlined-basic'
              label='Amount'
              variant='filled'
              fullWidth
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <Box className='flex justify-end'>
              <Button
                type='submit'
                variant='contained'
                color='primary'
                className='mt-2'
                disabled={withdrawLoading}
              >
                Withdraw
              </Button>
            </Box>
          </form>
        </Box>
      </Modal>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
        // className='absolute bottom-0 right-0'
      >
        <Alert severity={snackbarSeverity} onClose={handleSnackbarClose}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Wallet;
