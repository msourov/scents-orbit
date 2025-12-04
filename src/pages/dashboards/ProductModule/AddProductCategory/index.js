import {useEffect, useState} from 'react';
import {Formik, Form, Field, ErrorMessage} from 'formik';
// import * as Yup from 'yup';
import {
  TextField,
  Button,
  Grid,
  Paper,
  Typography,
  Snackbar,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import jwtAxios from '@crema/services/auth/jwt-auth';

const CategoryForm = () => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [sub1Categories, setSub1Categories] = useState([]);
  const [sub2Categories, setSub2Categories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSub1Category, setSelectedSub1Category] = useState('');
  const [selectedSub2Category, setSelectedSub2Category] = useState('');
  const [formKey, setFormKey] = useState(0);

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
  const getSub1Categories = async () => {
    try {
      const res = await jwtAxios.get('/product-api/sub1-get/');
      if (res.data.success) {
        setSub1Categories(res.data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };
  const getSub2Categories = async () => {
    try {
      const res = await jwtAxios.get('/product-api/sub2-get/');
      if (res.data.success) {
        setSub2Categories(res.data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };
  console.log(formKey);
  useEffect(() => {
    getCategories();
    getSub1Categories();
    getSub2Categories();
  }, []);

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  //   const handleSubmit = async (values, {resetForm, setSubmitting}) => {
  //     try {
  //       // Your submission logic here
  //       console.log('Submitted values:', values);
  //       resetForm();
  //     } catch (error) {
  //       console.error('Submission failed:', error);
  //     } finally {
  //       setSubmitting(false);
  //     }
  //   };

  const handleCategoryCreation = async (categoryName) => {
    try {
      const response = await jwtAxios.post('/product-api/cat-create/', {
        category_name: categoryName,
      });
      console.log('craeted category', response);
      setSnackbarMessage(response.data.message);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      setFormKey((prevKey) => prevKey + 1);
      setCategoryName('');
    } catch (error) {
      console.error(error);
      setSnackbarMessage(
        error.response?.data?.message.split(':')[1] ||
          'Failed to create category',
      );
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const handleCreateSubcategory = async (index, values, resetForm) => {
    let obj = {};

    if (index === 0) {
      obj = {
        category: selectedCategory,
        subCategory_1_name: values.subCategory_1_Name,
      };
    } else if (index === 1) {
      obj = {
        subCategory_2_name: values.subCategory_2_Name,
        subcategory_1: selectedSub1Category,
      };
    } else {
      obj = {
        subCategory_3_name: values.subCategory_3_Name,
        subcategory_2: selectedSub2Category,
      };
    }

    try {
      const response = await jwtAxios.post(
        `/product-api/sub${index + 1}-create/`,
        obj,
      );
      console.log(response.data);
      setSnackbarMessage(response.data.message);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);
      setFormKey((prevKey) => prevKey + 1);
      setSelectedCategory('');
      setSelectedSub1Category('');
      setSelectedSub2Category('');
      resetForm();
    } catch (error) {
      console.error(error);
      setSnackbarMessage(error.response?.data?.message.split(':')[1]);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  return (
    <Grid container justifyContent='center' marginTop={10}>
      <Grid item xs={12} sm={8} md={6}>
        <Paper elevation={3} sx={{p: 4}}>
          <Typography variant='h5' mb={4}>
            Create Category and Subcategories
          </Typography>
          <Grid container spacing={3} marginBlock={3}>
            <Grid item xs={12}>
              <TextField
                label='Category Name'
                name='categoryName'
                fullWidth
                value={categoryName}
                onChange={(event) => setCategoryName(event.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                type='submit'
                variant='contained'
                color='primary'
                // disabled={isSubmitting}
                onClick={() => handleCategoryCreation(categoryName)}
              >
                Create Category
              </Button>
            </Grid>
          </Grid>
          <Formik
            initialValues={{
              // categoryName: '',
              subCategory_1_Name: '',
              subCategory_2_Name: '',
              subCategory_3_Name: '',
            }}
            // validationSchema={validationSchema}
            onSubmit={(values, {setSubmitting}) => {
              // Submit logic for subcategories
              console.log('Submitted values:', values);
              setSubmitting(false);
            }}
          >
            {({isSubmitting, values, touched, errors, resetForm}) => (
              <Form>
                <Grid container spacing={3}>
                  {/* Subcategory 1 Field */}
                  <Grid item xs={12}>
                    <FormControl
                      fullWidth
                      error={touched?.categoryName && !!errors?.categoryName}
                    >
                      <InputLabel>Select Category</InputLabel>
                      <Field
                        as={Select}
                        label='Select Category'
                        name='category'
                        value={selectedCategory}
                        fullWidth
                        onChange={(event) =>
                          setSelectedCategory(event.target.value)
                        }
                      >
                        {categories.map((cat) => (
                          <MenuItem key={`c-${cat.id}`} value={cat.id}>
                            {cat.category_name}
                          </MenuItem>
                        ))}
                      </Field>
                      <FormHelperText>
                        {touched.categoryName && errors.categoryName
                          ? errors.categoryName
                          : ''}
                      </FormHelperText>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Subcategory 1 Name'
                      name='subCategory_1_Name'
                      fullWidth
                    />
                    <ErrorMessage
                      name='subCategory_1_Name'
                      component='div'
                      style={{color: 'red'}}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type='button'
                      variant='contained'
                      color='primary'
                      disabled={isSubmitting}
                      onClick={() =>
                        handleCreateSubcategory(0, values, resetForm)
                      }
                    >
                      Create Subcategory 1
                    </Button>
                  </Grid>

                  {/* Subcategory 2 Field */}
                  <Grid item xs={12}>
                    <FormControl
                      fullWidth
                      error={
                        touched.subCategory_1_Name &&
                        !!errors.subCategory_1_Name
                      }
                    >
                      <InputLabel>Select Subcategory 1</InputLabel>
                      <Field
                        as={Select}
                        label='Select Subcategory 1'
                        name='subCategory_1'
                        value={selectedSub1Category}
                        fullWidth
                        onChange={(event) =>
                          setSelectedSub1Category(event.target.value)
                        }
                      >
                        {sub1Categories.map((subCat1) => (
                          <MenuItem
                            key={`sc2-${subCat1.id}`}
                            value={subCat1.id}
                          >
                            {subCat1.subCategory_1_name}
                          </MenuItem>
                        ))}
                      </Field>
                      <FormHelperText>
                        {touched.subCategory_1_Name && errors.subCategory_1_Name
                          ? errors.subCategory_1_Name
                          : ''}
                      </FormHelperText>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Subcategory 2 Name'
                      name='subCategory_2_Name'
                      fullWidth
                    />
                    <ErrorMessage
                      name='subCategory_2_Name'
                      component='div'
                      style={{color: 'red'}}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type='button'
                      variant='contained'
                      color='primary'
                      disabled={isSubmitting}
                      onClick={() =>
                        handleCreateSubcategory(1, values, resetForm)
                      }
                    >
                      Create Subcategory 2
                    </Button>
                  </Grid>

                  {/* Subcategory 3 Field */}
                  <Grid item xs={12}>
                    <FormControl
                      fullWidth
                      error={
                        touched.subCategory_2_Name &&
                        !!errors.subCategory_2_Name
                      }
                    >
                      <InputLabel>Select Subcategory 2</InputLabel>
                      <Field
                        as={Select}
                        label='Select Subcategory 2'
                        name='subCategory_2_Name'
                        value={selectedSub2Category}
                        fullWidth
                        onChange={(event) =>
                          setSelectedSub2Category(event.target.value)
                        }
                      >
                        {sub2Categories.map((subCat2) => (
                          <MenuItem
                            key={`sc3-${subCat2.id}`}
                            value={subCat2.id}
                          >
                            {subCat2.subCategory_2_name}
                          </MenuItem>
                        ))}
                      </Field>
                      <FormHelperText>
                        {touched.subCategory_2_Name && errors.subCategory_2_Name
                          ? errors.subCategory_2_Name
                          : ''}
                      </FormHelperText>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <Field
                      as={TextField}
                      label='Subcategory 3 Name'
                      name='subCategory_3_Name'
                      fullWidth
                    />
                    <ErrorMessage
                      name='subCategory_3_Name'
                      component='div'
                      style={{color: 'red'}}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type='button'
                      variant='contained'
                      color='primary'
                      disabled={isSubmitting}
                      onClick={() =>
                        handleCreateSubcategory(2, values, resetForm)
                      }
                    >
                      Create Subcategory 3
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

export default CategoryForm;
