/* eslint-disable no-unused-vars */
import {
  Alert,
  Box,
  Button,
  Grid,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import RFQForm from './RFQForm';
import {useEffect, useState} from 'react';
import {useAuthMethod} from '@crema/utility/AuthHooks';
import jwtAxios from '@crema/services/auth/jwt-auth';

const MakeRFQ = () => {
  const [rfqForms, setRfqForms] = useState([{id: Date.now(), data: {}}]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [categories, setCategories] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const {logout} = useAuthMethod();
  const MAX_RFQ_FORMS = 20;

  useEffect(() => {
    const getCategoryName = async () => {
      try {
        const response = await jwtAxios.get('/product-api/cat-get/');
        setCategories(response?.data?.data || []);
      } catch (error) {
        console.error(error.response.data);
        if (error.response.data.status === 401) {
          logout();
        }
      }
    };

    getCategoryName();
  }, []);

  useEffect(() => {
    const existingDrafts = JSON.parse(localStorage.getItem('rfqDrafts')) || [];

    // Filter out empty forms from current rfqForms
    const nonEmptyForms = rfqForms.filter(
      (form) => form.data?.product_name && form.data?.category?.id,
    );

    const updatedDrafts = [...existingDrafts, ...nonEmptyForms];

    // Remove duplicates based on form id
    const uniqueDrafts = updatedDrafts.reduce((acc, currentForm) => {
      const existingIndex = acc.findIndex(
        (draft) => draft.id === currentForm.id,
      );
      if (existingIndex === -1) {
        acc.push(currentForm);
      } else {
        acc[existingIndex] = currentForm;
      }
      return acc;
    }, []);

    if (uniqueDrafts.length > 0) {
      localStorage.setItem('rfqDrafts', JSON.stringify(uniqueDrafts));
    } else {
      // Clear drafts if all forms are empty
      localStorage.removeItem('rfqDrafts');
    }
  }, [rfqForms]);

  const addForm = () => {
    if (rfqForms.length < MAX_RFQ_FORMS) {
      setRfqForms((prevForms) => [...prevForms, {id: Date.now(), data: {}}]);
    } else {
      alert(`You can only add up to ${MAX_RFQ_FORMS} RFQs.`);
    }
  };

  // const deleteForm = (id) => {
  //   setRfqForms((prevForms) => prevForms.filter((form) => form.id !== id));
  // };

  const deleteForm = (id) => {
    const updatedForms = rfqForms.filter((form) => form.id !== id);
    setRfqForms(updatedForms);
    const existingDrafts = JSON.parse(localStorage.getItem('rfqDrafts')) || [];
    const updatedDrafts = existingDrafts.filter((draft) => draft.id !== id);
    if (updatedDrafts.length > 0) {
      localStorage.setItem('rfqDrafts', JSON.stringify(updatedDrafts));
    } else {
      localStorage.removeItem('rfqDrafts');
    }
  };

  const updateFormData = (id, data) => {
    setRfqForms((prevForms) =>
      prevForms.map((form) =>
        form.id === id ? {...form, data: {...form.data, ...data}} : form,
      ),
    );
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const processedData = rfqForms.map((item) => ({
    ...item?.data,
    category: item?.data?.category?.id
      ? item?.data?.category?.id
      : item?.data?.category,
  }));

  // const handleDateChange = (event) => {
  //   const newExpiresOn = event.target.value;
  //   setExpiresOn(newExpiresOn);
  //   localStorage.setItem('expires_on', newExpiresOn);
  // };

  const handleDetailChange = (event) => {
    const newAdditionalDetails = event.target.value;
    setAdditionalDetails(newAdditionalDetails);
    localStorage.setItem('additional_details', newAdditionalDetails);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    const expiresOn = new Date();
    expiresOn.setDate(expiresOn.getDate() + 3);
    const additionalDetails = localStorage.getItem('additional_details');
    const payload = {
      expires_on: expiresOn.toISOString(),
      additional_details: additionalDetails,
      RFQ_author: JSON.parse(localStorage.getItem('user')).id,
      shipping_country: JSON.parse(localStorage.getItem('user'))
        .shipping_address?.country,
      shipping_city: JSON.parse(localStorage.getItem('user')).shipping_address
        ?.city,
      product_list: processedData,
    };

    try {
      const response = await jwtAxios.post('/quote-api/rfq/', payload);
      const existingDrafts =
        JSON.parse(localStorage.getItem('rfqDrafts')) || [];
      const numSubmittedForms = rfqForms.length;
      const remainingDrafts = existingDrafts.slice(
        0,
        existingDrafts.length - numSubmittedForms,
      );
      if (remainingDrafts.length > 0) {
        localStorage.setItem('rfqDrafts', JSON.stringify(remainingDrafts));
      } else {
        localStorage.removeItem('rfqDrafts');
      }
      localStorage.removeItem('additional_details');
      localStorage.removeItem('expires_on');
      console.log(response);
      showSnackbar('success', response?.data?.message);
      setRfqForms([{id: Date.now(), data: {}}]);
    } catch (error) {
      showSnackbar('error', error?.response?.data?.message);
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const showSnackbar = (severity, message) => {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  return (
    <Box>
      <Typography variant='h5' mb={4}>
        Request For Quote
      </Typography>
      <Grid container spacing={4} my={3}>
        {/* <Grid item xs={2.5}>
          <TextField
            fullWidth
            id='expires_on'
            name='expires_on'
            label='Expires On'
            type='date'
            value={expiresOn}
            // onChange={handleDateChange}
            required
            variant='filled'
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Grid> */}
        <Grid item xs={5}>
          <TextField
            fullWidth
            id='additional_details'
            name='additional_details'
            label='Additional Details'
            variant='filled'
            value={additionalDetails}
            onChange={handleDetailChange}
            // required
          />
        </Grid>
      </Grid>
      <Grid container spacing={0}>
        {rfqForms.map((form) => (
          <Grid item key={form.id} xs={12}>
            <RFQForm
              formId={form.id}
              deleteForm={deleteForm}
              updateFormData={updateFormData}
              formData={form.data}
              categories={categories}
              length={rfqForms.length}
            />
          </Grid>
        ))}
      </Grid>
      <Grid container justifyContent='flex-start' sx={{mt: 2}}>
        <Button
          onClick={addForm}
          variant='outlined'
          color='primary'
          disabled={rfqForms.length >= MAX_RFQ_FORMS}
        >
          Add product in RFQ
        </Button>
      </Grid>
      <Grid container justifyContent='flex-end' sx={{mt: 2}}>
        <Button variant='contained' color='primary' onClick={handleSubmit}>
          Submit All
        </Button>
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
      >
        <Alert severity={snackbarSeverity} onClose={handleSnackbarClose}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default MakeRFQ;
