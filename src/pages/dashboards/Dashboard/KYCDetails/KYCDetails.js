import {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {Typography, Box, Skeleton, Button} from '@mui/material';
import AppCard from '@crema/core/AppCard';
import SnackbarAlert from 'pages/common/SuccessSnackbar';
import jwtAxios from '@crema/services/auth/jwt-auth';

const skeleton = (
  <Box>
    {/* Title Skeleton */}
    <Skeleton
      variant='text'
      width='20%'
      height={20}
      style={{marginBottom: '1rem'}}
    />

    {/* Date and Status */}
    <Box className='flex flex-col gap-2' style={{marginBottom: '1rem'}}>
      <Skeleton
        variant='text'
        width='20%'
        height={20}
        style={{color: '#6b6b6b'}}
      />
      <Skeleton
        variant='rectangular'
        width={80}
        height={20}
        className='rounded-full'
      />
    </Box>

    {/* Boxes Skeleton */}
    <Box className='flex flex-wrap gap-4 mb-6'>
      {/* User Info Skeleton */}
      <Box className='w-[300px] p-4 bg-gray-100'>
        <Typography variant='body1'>
          <Skeleton variant='text' width='50%' height={20} />
        </Typography>
        <Skeleton variant='text' width='90%' height={20} />
        <Skeleton variant='text' width='90%' height={20} />
        <Skeleton variant='text' width='70%' height={20} />
        <Skeleton variant='text' width='80%' height={20} />
        <Skeleton variant='text' width='60%' height={20} />
      </Box>

      {/* Company Info Skeleton */}
      <Box className='w-[300px] p-4 bg-gray-100'>
        <Typography variant='body1'>
          <Skeleton variant='text' width='50%' height={20} />
        </Typography>
        <Skeleton variant='text' width='80%' height={20} />
        <Skeleton variant='text' width='70%' height={20} />
        <Skeleton variant='text' width='80%' height={20} />
      </Box>

      {/* Bank Info Skeleton */}
      <Box className='w-[300px] p-4 bg-gray-100'>
        <Typography variant='body1'>
          <Skeleton variant='text' width='50%' height={20} />
        </Typography>
        <Skeleton variant='text' width='90%' height={20} />
        <Skeleton variant='text' width='80%' height={20} />
        <Skeleton variant='text' width='70%' height={20} />
        <Skeleton variant='text' width='60%' height={20} />
        <Skeleton variant='text' width='60%' height={20} />
      </Box>

      {/* Shipping Info Skeleton */}
      <Box className='w-[300px] p-4 bg-gray-100'>
        <Typography variant='body1'>
          <Skeleton variant='text' width='50%' height={20} />
        </Typography>
        <Skeleton variant='text' width='80%' height={20} />
      </Box>
    </Box>
  </Box>
);

export default function KYCDetails() {
  const {id} = useParams();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [details, setDetails] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getKYCDetails();
  }, [id]);

  const handleAccept = async () => {
    try {
      const response = await jwtAxios.post(
        `/user-api/accept-kyc/?Control_id=${id}`,
      );
      if (response.status === 200) {
        navigate(-1);
      }
      console.log(response);
    } catch (error) {
      console.error(error.response);
    }
  };

  const handleReject = async () => {
    try {
      const response = await jwtAxios.post(
        `/user-api/reject-kyc/?Control_id=${id}`,
      );
      console.log(response);
    } catch (error) {
      console.error(error.response);
    }
  };

  const getKYCDetails = async () => {
    try {
      const response = await jwtAxios.get(`/user-api/pending-review/`);
      console.log(JSON.stringify(response?.data?.pending_data, undefined, 2));
      if (response?.data?.success) {
        if (response?.data?.pending_data) {
          console.log('inside if');
          const filteredKYCData = response.data.pending_data.find(
            (item) => item.id === parseInt(id),
          );
          setDetails(filteredKYCData);
          console.log('filteredKYCData', filteredKYCData);
        } else {
          console.log('No pending data found');
        }

        setLoading(false);
        showSnackbar('success', 'KYC Fetched');
      } else {
        throw new Error(response?.message || 'Failed to fetch details');
      }
    } catch (error) {
      showSnackbar('error', 'Error fetching details');
      setLoading(false);
    }
  };

  details && console.log('details', details);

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
          <Typography variant='h3' mb={2} className='text-gray-500 border-b-2'>
            KYC Details
          </Typography>
        </div>
        <div id='printable-content'>
          {loading ? (
            skeleton
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                marginTop: '1rem',
              }}
            >
              <div
                className='flex flex-col gap-2'
                // style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}
              >
                <Typography
                  variant='body1'
                  style={{color: '#6b6b6b', fontSize: '0.875rem'}}
                >
                  {new Date(details?.created_at).toLocaleString()}
                </Typography>
                <Typography
                  className={`w-fit px-2 py-1 rounded-full text-sm font-semibold ${
                    details?.is_accepted
                      ? 'bg-green-200 text-green-800'
                      : details?.is_archived
                      ? 'bg-red-200 text-red-800'
                      : details?.is_submitted
                      ? 'bg-yellow-200 text-yellow-800'
                      : 'bg-blue-200 text-blue-800'
                  }`}
                  style={{maxWidth: '150px', textAlign: 'center'}}
                >
                  {details?.is_accepted
                    ? 'Accepted'
                    : details?.is_archived
                    ? 'Rejected'
                    : details?.is_submitted
                    ? 'Submitted'
                    : 'Reviewed'}
                </Typography>
              </div>

              <Box className='flex flex-wrap gap-4 mb-6'>
                <Box className='w-[300px] bg-lime-100 p-4 text-gray-600 space-y-1'>
                  <Typography className='text-lg text-center font-semibold text-gray-500 border-b-2 mb-2'>
                    User Info
                  </Typography>

                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.user?.first_name +
                      ' ' +
                      details?.kyc_form?.user?.last_name}{' '}
                    <p className='inline text-lime-600 font-semibold'>
                      {details?.kyc_form?.user?.is_supplier
                        ? '(Supplier)'
                        : details?.kyc_form?.user?.is_customer
                        ? '(Customer)'
                        : ''}
                    </p>
                  </Typography>

                  <Typography variant='body1' fontWeight={700}></Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.user?.email || 'N/A'}
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.user?.phone_no || 'N/A'}
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {
                      new Date(details?.kyc_form?.user?.date_of_birth)
                        .toLocaleString()
                        .split(',')[0]
                    }{' '}
                    <p className='inline text-gray-400  ml-2'>
                      (Date of birth)
                    </p>
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    <p className='inline text-gray-400  ml-2'>
                      (Trade License Number)
                    </p>
                    {details?.kyc_form?.trade_license_no || 'N/A'}
                  </Typography>
                </Box>
                <Box className='w-[300px] bg-purple-100 p-4 text-gray-600 space-y-1'>
                  <Typography className='text-lg text-center font-semibold text-gray-500 border-b-2 mb-2'>
                    Company Info
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.company_details?.name || 'N/A'}
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.company_details?.email || 'N/A'}
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.company_details?.phone_number || 'N/A'}
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.company_details?.address || 'N/A'}
                  </Typography>
                </Box>

                <Box className='w-[300px] bg-amber-100 p-4 text-gray-600 space-y-1'>
                  <Typography className='text-lg text-center font-semibold text-gray-500 border-b-2 mb-2'>
                    Bank Info
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.bank_details?.bank_name || 'N/A'}
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.bank_details?.branch_name || 'N/A'}
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.bank_details?.routing_number || 'N/A'}
                    <p className='inline text-gray-400  ml-2'>
                      (Routing Number)
                    </p>
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.bank_details?.account_holder_name ||
                      'N/A'}
                    <p className='inline text-gray-400  ml-2'>
                      (Account Holder Name)
                    </p>
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.bank_details?.account_number || 'N/A'}
                    <p className='inline text-gray-400  ml-2'>
                      (Account Number)
                    </p>
                  </Typography>
                </Box>
                <Box className='w-[300px] bg-emerald-100 p-4 text-gray-600 space-y-1'>
                  <Typography className='text-lg text-center font-semibold text-gray-500 border-b-2 mb-2'>
                    Shipping Info
                  </Typography>
                  <Typography variant='body1' fontWeight={700}>
                    {details?.kyc_form?.shipping_address?.address_line +
                      ', ' +
                      details?.kyc_form?.shipping_address?.city +
                      ', ' +
                      details?.kyc_form?.shipping_address?.country || 'N/A'}
                  </Typography>
                </Box>
              </Box>
            </div>
          )}
        </div>
        <Box className='space-x-3 mt-4'>
          <Button variant='contained' onClick={handleAccept}>
            Accept
          </Button>
          <Button variant='outlined' color='error' onClick={handleReject}>
            Reject
          </Button>
        </Box>
      </AppCard>
    </div>
  );
}
