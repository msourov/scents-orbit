/* eslint-disable react/prop-types */
import {Formik, Form, Field, ErrorMessage} from 'formik';
import {
  TextField,
  Select,
  Button,
  Grid,
  Paper,
  Typography,
  Snackbar,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
} from '@mui/material';
import * as Yup from 'yup';
import {Alert} from '@mui/material';
import {useEffect, useState} from 'react';
import jwtAxios from '@crema/services/auth/jwt-auth';
import {useNavigate} from 'react-router-dom';

const validationSchema = Yup.object().shape({
  item_name: Yup.string().required('Item Name is required'),
  brand_name: Yup.string().required('Brand Name is required'),
  barcode: Yup.string().required('Barcode is required'),
  size: Yup.string().required('Size is required'),
  gender: Yup.string()
    .oneOf(['men', 'women', 'others'], 'Invalid gender selection')
    .required('Gender is required'),
  market_avg_price: Yup.number().required('Market Average Price is required'),
  category: Yup.string().required('Category is required'),
  subcategory_1: Yup.string().required('Subcategory 1 is required'),
  subcategory_2: Yup.string().required('Subcategory 2 is required'),
  subcategory_3: Yup.string().nullable(),
  product_image_url: Yup.string(),
});

const ProductForm = ({data = null, operation, handleModalOpen = null}) => {
  const [categories, setCategories] = useState([]);
  const [sub1Categories, setSub1Categories] = useState([]);
  const [sub2Categories, setSub2Categories] = useState([]);
  const [sub3Categories, setSub3Categories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSub1Category, setSelectedSub1Category] = useState('');
  const [selectedSub2Category, setSelectedSub2Category] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');

  const navigate = useNavigate();
  const getCategories = async () => {
    try {
      const res = await jwtAxios.get('/product-api/cat-get/');
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getCategories();
  }, []);

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleCategoryChange = (event, setFieldValue) => {
    const selectedCatID = parseInt(event.target.value);
    setFieldValue('category', selectedCatID);
    setSelectedCategory(selectedCatID);
    // console.log('categories', categories);
    const subCat1 =
      categories &&
      categories.find((category) => category.id === selectedCatID);
    if (subCat1) {
      setSub1Categories(subCat1?.subcategories_1);
      setSub2Categories([]);
      setSub3Categories([]);
      setSelectedSub1Category('');
      setSelectedSub2Category('');
      // console.log('subCat.subcategory_1', subCat1);
    }
  };
  const handleSubCategory1Change = async (event, setFieldValue) => {
    const selectedSubCat1ID = parseInt(event.target.value);
    setFieldValue('subcategory_1', selectedSubCat1ID);
    setSelectedSub1Category(selectedSubCat1ID);
    try {
      const res = await jwtAxios.get(
        process.env.REACT_APP_BASE_URL + '/product-api/sub1-get/',
      );
      if (res.data.success) {
        const subCat2 =
          res.data.data &&
          res.data.data.find((sub1Cat) => sub1Cat.id === selectedSubCat1ID);
        if (subCat2) {
          setSub2Categories(subCat2.subcategories_2);
          setSub3Categories([]);
          setSelectedSub2Category('');
          // console.log('subCat2.subcategories_2', subCat2.subcategories_2);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleSubCategory2Change = async (event, setFieldValue) => {
    const selectedSubCat2ID = parseInt(event.target.value);
    setFieldValue('subcategory_2', selectedSubCat2ID);
    setSelectedSub2Category(selectedSubCat2ID);
    try {
      const res = await jwtAxios.get(
        process.env.REACT_APP_BASE_URL + '/product-api/sub2-get/',
      );
      if (res.data.success) {
        const subCat3 =
          res.data.data &&
          res.data.data.find((sub2Cat) => sub2Cat.id === selectedSubCat2ID);
        if (subCat3) {
          setSub3Categories(subCat3.subcategories_3);
          // console.log('subCat3.subcategories_3', subCat3.subcategories_3);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleSubCategory3Change = async (event, setFieldValue) => {
    // console.log('handleSubCategory3Change subcat2', event.target.value);
    const selectedSubCat3ID = parseInt(event.target.value);
    setFieldValue('subcategory_3', selectedSubCat3ID);
  };

  const handleCreateSubmit = async (values, {resetForm, setSubmitting}) => {
    try {
      values && console.log('values', typeof values.category);
      const payload = {
        ...values,
        category: values.category.toString(),
        subcategory_1: values.subcategory_1.toString(),
        subcategory_2: values.subcategory_2.toString(),
        subcategory_3: values.subcategory_3
          ? values.subcategory_3.toString()
          : null,
      };
      console.log('payload', payload);
      const response = await jwtAxios.post(
        process.env.REACT_APP_BASE_URL + '/product-api/product-create/',
        payload,
      );
      console.log('Response:', response.data);
      setSnackbarMessage(response.data.message);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      resetForm();
      navigate('/dashboards/catalog');
    } catch (error) {
      setSnackbarMessage(
        error.response?.data?.message || 'Failed to create product',
      );
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async (values, {resetForm, setSubmitting}) => {
    try {
      values && console.log('values', typeof values.category);
      const payload = {
        ...values,
        category: values?.category.toString(),
        subcategory_1: values?.subcategory_1.toString(),
        subcategory_2: values?.subcategory_2.toString(),
        subcategory_3: values?.subcategory_3.toString(),
      };
      console.log('payload', payload);
      const response = await jwtAxios.put(
        '/product-api/product-update',
        payload,
        {
          params: {
            product_id: data?.id,
          },
        },
      );
      console.log(response.data);
      if (response.data.success) {
        setSnackbarMessage(response.data.message);
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
        resetForm();
        handleModalOpen(false);
      }
    } catch (error) {
      setSnackbarMessage(
        error.response?.data?.message || 'Failed to update product',
      );
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Grid container justifyContent='center'>
      <Grid item xs={12} sm={8} md={6}>
        <Paper elevation={3} sx={{p: 4}}>
          <Typography variant='h5' mb={4}>
            {`${operation} Product Details`}
          </Typography>
          <Formik
            initialValues={{
              item_name: data?.item_name || '',
              brand_name: data?.brand_name || '',
              barcode: data?.barcode || '',
              size: data?.size || '',
              gender: data?.gender
                ? data?.gender === 'male' || data?.gender === 'men'
                  ? 'men'
                  : data?.gender === 'female' || data?.gender === 'women'
                  ? 'women'
                  : 'others'
                : '',
              market_avg_price: data?.market_avg_price || '',
              unit: data?.unit || '',
              category: data?.category?.id || '',
              subcategory_1: data?.subcategory_1?.id || '',
              subcategory_2: data?.subcategory_2?.id || '',
              subcategory_3: data?.subcategory_3?.id || '',
              product_image_url: data?.product_image_url || '',
            }}
            validationSchema={operation === 'Add' ? validationSchema : null}
            onSubmit={
              operation === 'Add' ? handleCreateSubmit : handleEditSubmit
            }
          >
            {({values, errors, touched, setFieldValue}) => (
              <Form>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Item'
                      name='item_name'
                      fullWidth
                      error={!!errors.item_name}
                      helperText={<ErrorMessage name='item_name' />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Brand'
                      name='brand_name'
                      fullWidth
                      error={!!errors.brand_name}
                      helperText={<ErrorMessage name='brand_name' />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Barcode'
                      name='barcode'
                      fullWidth
                      error={!!errors.barcode}
                      helperText={<ErrorMessage name='barcode' />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Size'
                      name='size'
                      fullWidth
                      error={!!errors.size}
                      helperText={<ErrorMessage name='size' />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl
                      fullWidth
                      error={touched.gender && !!errors.gender}
                    >
                      <InputLabel>Gender</InputLabel>
                      <Field as={Select} label='Gender' name='gender' fullWidth>
                        <MenuItem value='men'>Men</MenuItem>
                        <MenuItem value='women'>Women</MenuItem>
                        <MenuItem value='others'>Others</MenuItem>
                      </Field>
                      <FormHelperText>
                        {touched.gender && errors.gender ? errors.gender : ''}
                      </FormHelperText>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Market Average Price'
                      name='market_avg_price'
                      fullWidth
                      error={!!errors.market_avg_price}
                      helperText={<ErrorMessage name='market_avg_price' />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Unit'
                      name='unit'
                      fullWidth
                      error={!!errors.market_avg_price}
                      helperText={<ErrorMessage name='unit' />}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <FormControl
                      fullWidth
                      error={touched.category && !!errors.category}
                    >
                      <InputLabel>Category</InputLabel>
                      <Field
                        as={Select}
                        label='Category'
                        name='category'
                        value={values.category}
                        fullWidth
                        onChange={(event) =>
                          handleCategoryChange(event, setFieldValue)
                        }
                        // value={selectedCategory.id}
                      >
                        {categories.map((category) => (
                          <MenuItem
                            key={`c-${category.id}`}
                            value={category.id}
                          >
                            {category.category_name}
                          </MenuItem>
                        ))}
                      </Field>
                      <FormHelperText>
                        {touched.category && errors.category
                          ? errors.category
                          : ''}
                      </FormHelperText>
                    </FormControl>
                  </Grid>
                  {selectedCategory && (
                    <>
                      <Grid item xs={12}>
                        <FormControl
                          fullWidth
                          error={
                            touched.subcategory_1 && !!errors.subcategory_1
                          }
                        >
                          <InputLabel>Subcategory 1</InputLabel>
                          <Field
                            as={Select}
                            label='Subcategory 1'
                            name='subcategory_1'
                            value={values.subcategory_1}
                            fullWidth
                            onChange={(event) =>
                              handleSubCategory1Change(event, setFieldValue)
                            }
                          >
                            {sub1Categories &&
                              sub1Categories.map((item) => (
                                <MenuItem
                                  key={`sc1-${item.id}`}
                                  value={item.id}
                                >
                                  {item.subCategory_1_name}
                                </MenuItem>
                              ))}
                          </Field>
                          <FormHelperText>
                            {touched.subcategory_1 && errors.subcategory_1
                              ? errors.subcategory_1
                              : ''}
                          </FormHelperText>
                        </FormControl>
                      </Grid>
                    </>
                  )}
                  {selectedSub1Category && (
                    <>
                      <Grid item xs={12}>
                        <FormControl
                          fullWidth
                          error={
                            touched.subcategory_2 && !!errors.subcategory_2
                          }
                        >
                          <InputLabel>Subcategory 2</InputLabel>
                          <Field
                            as={Select}
                            label='Subcategory 2'
                            name='subcategory_2'
                            value={values.subcategory_2}
                            fullWidth
                            onChange={(event) =>
                              handleSubCategory2Change(event, setFieldValue)
                            }
                          >
                            {sub2Categories &&
                              sub2Categories.map((item) => (
                                <MenuItem
                                  key={`sc2-${item.id}`}
                                  value={item.id}
                                >
                                  {item.subCategory_2_name}
                                </MenuItem>
                              ))}
                          </Field>
                          <FormHelperText>
                            {touched.subcategory_2 && errors.subcategory_2
                              ? errors.subcategory_2
                              : ''}
                          </FormHelperText>
                        </FormControl>
                      </Grid>
                    </>
                  )}
                  {selectedSub2Category && (
                    <>
                      <Grid item xs={12}>
                        <FormControl
                          fullWidth
                          error={
                            touched.subcategory_3 && !!errors.subcategory_3
                          }
                        >
                          <InputLabel>Subcategory 3</InputLabel>
                          <Field
                            as={Select}
                            label='Subcategory 3'
                            name='subcategory_3'
                            value={values.subcategory_3}
                            fullWidth
                            onChange={(event) =>
                              handleSubCategory3Change(event, setFieldValue)
                            }
                          >
                            {sub3Categories &&
                              sub3Categories.map((item) => (
                                <MenuItem
                                  key={`sc3-${item.id}`}
                                  value={item.id}
                                >
                                  {item.subCategory_3_name}
                                </MenuItem>
                              ))}
                          </Field>
                          <FormHelperText>
                            {touched.subcategory_3 && errors.subcategory_3
                              ? errors.subcategory_3
                              : ''}
                          </FormHelperText>
                        </FormControl>
                      </Grid>
                    </>
                  )}
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Product Image Url'
                      name='product_image_url'
                      fullWidth
                      error={!!errors.product_image_url}
                      helperText={<ErrorMessage name='product_image_url' />}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button type='submit' variant='contained' color='primary'>
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </Paper>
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
    </Grid>
  );
};

export default ProductForm;
