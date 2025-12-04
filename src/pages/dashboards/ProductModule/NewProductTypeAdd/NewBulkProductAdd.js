import React, {useEffect, useState} from 'react';
import {Formik, Form, Field, ErrorMessage} from 'formik';
import * as Yup from 'yup';
import {
  Button,
  Grid,
  Paper,
  Typography,
  Snackbar,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  FormHelperText,
  Box,
} from '@mui/material';
import {Alert} from '@mui/material';
import jwtAxios from '@crema/services/auth/jwt-auth';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';

const validationSchema = Yup.object().shape({
  category: Yup.string().required('Category is required'),
  subcategory_1: Yup.string().required('Subcategory 1 is required'),
  subcategory_2: Yup.string().required('Subcategory 2 is required'),
  subcategory_3: Yup.string().required('Subcategory 3 is required'),
  product_sheet: Yup.mixed()
    .required('A file is required')
    .test(
      'fileFormat',
      'Unsupported file format',
      (value) =>
        !value ||
        (value &&
          [
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
            'application/vnd.ms-excel.sheet.macroEnabled.12', // .xlsm
            'application/vnd.ms-excel.sheet.binary.macroEnabled.12', // .xlsb
            'application/vnd.ms-excel', // .xls
            'text/xml', // .xml
          ].includes(value.type)),
    )
    .test(
      'fileSize',
      'File size is too large',
      (value) => !value || (value && value.size <= 52428800), // 50MB
    ),
});
const NewBulkProductAdd = () => {
  const [categories, setCategories] = useState([]);
  const [sub1Categories, setSub1Categories] = useState([]);
  const [sub2Categories, setSub2Categories] = useState([]);
  const [sub3Categories, setSub3Categories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSub1Category, setSelectedSub1Category] = useState('');
  const [selectedSub2Category, setSelectedSub2Category] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await jwtAxios.get(
          process.env.REACT_APP_BASE_URL + '/product-api/cat-get/',
        );
        if (res.data.success) {
          setCategories(res.data.data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getCategories();
  }, []);

  const handleSubmit = async (values, {resetForm, setSubmitting}) => {
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const formData = new FormData();
      for (let key in values) {
        formData.append(key, values[key]);
      }
      const response = await axios.post(
        process.env.REACT_APP_BASE_URL + '/product-api/product-bulk-create/',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      console.log('Response:', response.data);
      setSnackbarMessage('Bulk product uploaded successfully');
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      resetForm();
      navigate('/dashboards/catalog');
    } catch (error) {
      console.error('Failed to upload product');
      console.error('Error:', error.message);
      setSnackbarMessage('Failed to upload product');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setSubmitting(false);
      setLoading(false);
    }
  };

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
      console.log('subCat.subcategory_1', subCat1);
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
          console.log('subCat2.subcategories_2', subCat2.subcategories_2);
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
          console.log('subCat3.subcategories_3', subCat3.subcategories_3);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleSubCategory3Change = async (event, setFieldValue) => {
    console.log('handleSubCategory3Change subcat2', event.target.value);
    const selectedSubCat3ID = parseInt(event.target.value);
    setFieldValue('subcategory_3', selectedSubCat3ID);
  };

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');

  return (
    <Grid container justifyContent='center'>
      <Grid item xs={12} sm={8} md={6}>
        <Paper elevation={3} sx={{p: 4}}>
          <Typography variant='h5' mb={4}>
            Add Product Details
          </Typography>
          <Formik
            initialValues={{
              category: '',
              subcategory_1: '',
              subcategory_2: '',
              subcategory_3: '',
              product_sheet: '',
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({values, errors, touched, setFieldValue}) => (
              <Form>
                <Grid container spacing={3}>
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
                    <input
                      id='file'
                      name='product_sheet'
                      type='file'
                      onChange={(event) => {
                        setFieldValue(
                          'product_sheet',
                          event.currentTarget.files[0],
                        );
                      }}
                    />
                    <ErrorMessage
                      name='product_sheet'
                      component='div'
                      className='field-error'
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type='submit'
                      variant='contained'
                      color='primary'
                      disabled={loading}
                    >
                      Submit
                    </Button>
                  </Grid>
                  <Box marginInline='auto' marginTop='1.5rem'>
                    <a
                      href='https://drive.google.com/uc?export=download&id=1QgkBsPooG2OHbOIwk9mX_o1FdzvQ8esv'
                      download
                      className='text-blue-400'
                    >
                      Download Sample Template File
                    </a>
                  </Box>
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

export default NewBulkProductAdd;
