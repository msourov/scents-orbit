/* eslint-disable react/prop-types */
import {useState} from 'react';
import {
  Box,
  Button,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  IconButton,
} from '@mui/material';
import {CloudUpload} from '@mui/icons-material';
import {useDepositMutation} from 'redux/rtkQuery/api/walletSlice';

const UploadReceipt = ({
  onPrev,
  onClose,
  setModalStep,
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
}) => {
  const [deposit, {isLoading}] = useDepositMutation();
  const [receiptType, setReceiptType] = useState('bank_deposit');
  const [file, setFile] = useState(null);
  const [formData, setFormData] = useState({
    receipt_reference_no: '',
    date_of_transaction: '',
    amount: null,
    payment_method: '',
  });

  const handleReceiptTypeChange = (event, newType) => {
    if (newType !== null) {
      setReceiptType(newType);
    }
  };

  const handleFileChange = (event) => {
    const uploadedFile = event.target.files[0];
    setFile(
      'https://img.freepik.com/free-vector/flat-design-receipt-book-template_23-2149826349.jpg',
    );
  };

  const handleInputChange = (event) => {
    const {name, value} = event.target;
    setFormData({
      ...formData,
      [name]: name === 'amount' && isNaN(value) ? '' : value,
    });
  };

  const handleSubmit = async () => {
    if (
      !formData.receipt_reference_no ||
      !formData.date_of_transaction ||
      !formData.amount ||
      !file
    ) {
      alert('Please fill in all required fields and upload a file.');
      return;
    }

    try {
      const receiptData = {
        ...formData,
        document_photo_url: file,
      };
      const response = await deposit(receiptData).unwrap();
      setSnackbarSeverity('success');
      setSnackbarMessage(response?.message || 'Deposit successful!');
    } catch (error) {
      setSnackbarSeverity('error');
      setSnackbarMessage(
        error?.data?.message || 'Deposit failed. Please try again.',
      );
    } finally {
      setSnackbarOpen(true);
      onClose();
      setModalStep(0);
    }
  };

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 500,
        mx: 'auto',
        p: 3,
        border: '1px dashed #ccc',
        borderRadius: 2,
        textAlign: 'center',
      }}
    >
      {/* File Upload Section */}
      <Box
        sx={{
          border: '1px dashed #ccc',
          p: 2,
          borderRadius: 2,
          mb: 2,
          position: 'relative',
          backgroundColor: '#f9f9f9',
        }}
      >
        <IconButton component='label'>
          <CloudUpload sx={{fontSize: 40, color: '#ff5722'}} />
          <input
            type='file'
            hidden
            onChange={handleFileChange}
            accept='image/png, image/jpeg'
          />
        </IconButton>
        <Typography variant='body2' sx={{mt: 1}}>
          Drag or Attach here
        </Typography>
        <Typography variant='caption' color='text.secondary'>
          PNG, JPG, and JPEG files are allowed
        </Typography>
        {file && (
          <Typography variant='caption' sx={{mt: 1, display: 'block'}}>
            Selected file: {file.name}
          </Typography>
        )}
      </Box>

      {/* Receipt Type Toggle */}
      <Typography variant='subtitle1' sx={{mt: 2, mb: 1}}>
        Receipt Type
      </Typography>
      <ToggleButtonGroup
        defaultValue='bank_deposit'
        value={receiptType}
        exclusive
        onChange={handleReceiptTypeChange}
        sx={{mb: 2}}
      >
        <ToggleButton value='bank_deposit'>Bank Deposit</ToggleButton>
        <ToggleButton value='bank_transfer'>Bank Transfer</ToggleButton>
        <ToggleButton value='check'>Check</ToggleButton>
      </ToggleButtonGroup>

      {/* Form Fields */}
      <TextField
        label='Receipt Reference No'
        variant='outlined'
        fullWidth
        margin='normal'
        name='receipt_reference_no'
        value={formData.receipt_reference_no}
        onChange={handleInputChange}
      />
      <TextField
        label='Date of Deposit'
        type='date'
        InputLabelProps={{shrink: true}}
        variant='outlined'
        fullWidth
        margin='normal'
        name='date_of_transaction'
        value={formData.date_of_transaction || new Date()}
        onChange={handleInputChange}
      />
      <TextField
        label='Receipt Amount'
        variant='outlined'
        fullWidth
        margin='normal'
        name='amount'
        value={formData.amount}
        onChange={handleInputChange}
      />

      <Button
        variant='contained'
        color='error'
        fullWidth
        sx={{mt: 2, textTransform: 'none'}}
        onClick={handleSubmit}
        disabled={isLoading}
      >
        Submit Receipt
      </Button>
      <Box className='float-right space-x-4 mt-8'>
        <Button variant='outlined' className='w-[100px]' onClick={onPrev}>
          Previous
        </Button>
      </Box>
    </Box>
  );
};

export default UploadReceipt;
