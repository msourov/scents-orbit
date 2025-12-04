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
import {useEffect, useState} from 'react';
import {useAuthMethod} from '@crema/utility/AuthHooks';
import jwtAxios from '@crema/services/auth/jwt-auth';
import RFQDraftForm from './RFQDraftForm';
import {useUserContext} from '@crema/utility/AppContextProvider/UserContextProvider';

const RFQDraft = () => {
  const [rfqForms, setRfqForms] = useState([{id: Date.now(), data: {}}]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [categories, setCategories] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const {logout} = useAuthMethod();
  const MAX_RFQ_FORMS = 20;
  const [isAdmin, setIsAdmin] = useState('');
  const [isSupplier, setIsSupplier] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    setIsAdmin(user?.role === 'admin');
    setIsSupplier(user?.is_supplier);

    const savedForms = JSON.parse(localStorage.getItem('rfqDrafts'));
    // console.log('savedForms', savedForms);
    if (savedForms && savedForms.length > 0) {
      const filterEmptyForms = savedForms.filter(
        (form) => form.data?.product_name && form.data?.category?.id,
      );
      setRfqForms(filterEmptyForms);
    }
    setAdditionalDetails(localStorage.getItem('additional_details'));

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

    const getDraftRfqs = async () => {
      try {
        const response = await jwtAxios.get('/order-api/get-draft/');
        const data = response?.data.data.product_details;
        if (data.length > 0) {
          const processFetchedRFQs = data.map((item) => ({
            id: item?.product?.id || Date.now(),
            data: {
              product_name: item?.product?.item_name,
              brand: item?.product?.brand_name,
              size: item?.product?.size,
              product_quantity: item?.quantity,
              category: item?.product?.category,
              existed_product_id: item?.product?.id,
            },
          }));
          setRfqForms((prevForms) => {
            const savedForms =
              JSON.parse(localStorage.getItem('rfqDrafts')) || [];

            const combinedForms = processFetchedRFQs.map((fetchedForm) => {
              const localVersion = savedForms.find(
                (savedForm) =>
                  savedForm.data?.existed_product_id ===
                  fetchedForm.data?.existed_product_id,
              );
              return localVersion || fetchedForm;
            });

            const extraLocalForms = savedForms.filter(
              (savedForm) =>
                !processFetchedRFQs.some(
                  (fetchedForm) =>
                    fetchedForm.data?.existed_product_id ===
                    savedForm.data?.existed_product_id,
                ),
            );

            return [...combinedForms, ...extraLocalForms];
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    getCategoryName();
    getDraftRfqs();
  }, []);

  useEffect(() => {
    if (rfqForms.length > 0) {
      localStorage.setItem('rfqDrafts', JSON.stringify(rfqForms));
    }
  }, [rfqForms]);

  useEffect(() => {
    localStorage.setItem('additional_details', additionalDetails);
  }, [additionalDetails]);

  const addForm = () => {
    if (rfqForms.length < MAX_RFQ_FORMS) {
      setRfqForms((prevForms) => [...prevForms, {id: Date.now(), data: {}}]);
    } else {
      alert(`You can only add up to ${MAX_RFQ_FORMS} RFQs.`);
    }
  };

  const deleteForm = (id) => {
    setRfqForms((prevForms) => prevForms.filter((form) => form.id !== id));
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
    is_set_unit_price: item?.data?.is_set_unit_price === true,
    unit_target_price: item?.data?.unit_target_price || 0,
  }));

  const handleDetailChange = (event) => {
    setAdditionalDetails(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const expiresOn = new Date();
    expiresOn.setDate(expiresOn.getDate() + 3);

    const payload = {
      expires_on: expiresOn.toISOString(),
      additional_details: localStorage.getItem('additional_details'),
      RFQ_author: JSON.parse(localStorage.getItem('user')).id,
      shipping_country: JSON.parse(localStorage.getItem('user'))
        .shipping_address?.country,
      shipping_city: JSON.parse(localStorage.getItem('user')).shipping_address
        ?.city,
      product_list: processedData,
    };
    try {
      const response = await jwtAxios.post('/quote-api/rfq/', payload);
      localStorage.removeItem('rfqDrafts');
      localStorage.removeItem('additional_details');
      setRfqForms([{id: Date.now(), data: {}}]);
      if (response?.data?.status === 200) {
        await jwtAxios.delete('/order-api/draft-delete/');
      }
      showSnackbar('success', response?.data?.message);
    } catch (error) {
      console.log(error.response);
      showSnackbar('error', error.response.data.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const showSnackbar = (severity, message) => {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  if (isAdmin || isSupplier) {
    return (
      <Typography variant='h6' color='textSecondary'>
        Access Denied
      </Typography>
    );
  }
  return (
    <Box>
      <Typography variant='h5' mb={4}>
        Request For Quote
      </Typography>
      <Grid container spacing={4} my={3}>
        <Grid item xs={2}>
          <TextField
            fullWidth
            id='additional_details'
            name='additional_details'
            label='Additional Details'
            value={additionalDetails}
            onChange={handleDetailChange}
            required
          />
        </Grid>
      </Grid>
      <Grid container spacing={0}>
        {rfqForms.map((form) => (
          <Grid item key={form.id} xs={12}>
            <RFQDraftForm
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
          Add RFQ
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

export default RFQDraft;
