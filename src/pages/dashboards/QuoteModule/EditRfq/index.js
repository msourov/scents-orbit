import React, {useState, useEffect, useRef} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {
  Typography,
  TextField,
  Button,
  Box,
  Divider,
  IconButton,
  Collapse,
  Paper,
  Select,
  MenuItem,
  Grid,
  FormControlLabel,
  Switch,
} from '@mui/material';
import {ExpandMore, ExpandLess, Delete} from '@mui/icons-material';
import jwtAxios from '@crema/services/auth/jwt-auth';
import SnackbarAlert from 'pages/common/SuccessSnackbar';
import AppCard from '@crema/core/AppCard';
import {useAuthMethod} from '@crema/utility/AuthHooks';
import AppLoader from '@crema/core/AppLoader';

const EditRfq = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [searchedProducts, setSearchedProducts] = useState([]);
  const [manualEntry, setManualEntry] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [focusedProductIndex, setFocusedProductIndex] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('');
  const [loading, setLoading] = useState(true);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState({});
  const [expanded, setExpanded] = useState({});
  const {logout} = useAuthMethod();

  const isSupplier = JSON.parse(localStorage.getItem('user'))?.is_supplier;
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
    getRFQDetails(id);
  }, [id]);
  const debounceTimeout = useRef(null);

  const getRFQDetails = async () => {
    try {
      const response = await jwtAxios.get(
        `/quote-api/get?RFQ_id=${id}&_=${new Date().getTime()}`,
      );
      if (response?.data?.status === 200) {
        setDetails(response?.data?.data);
        setLoading(false);
      } else {
        throw new Error(response?.message || 'Failed to fetch details');
      }
    } catch (error) {
      showSnackbar('error', 'Error fetching details');
      setLoading(false);
    }
  };
  const debounce = (func, delay) => {
    return (...args) => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      debounceTimeout.current = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const handleProductSearch = async (event) => {
    const query = event.target.value;
    if (query?.length >= 1) {
      try {
        const response = await jwtAxios.get('/product-api/search', {
          params: {query: query},
        });
        setSearchedProducts(response?.data?.data);
        setShowResults(focusedProductIndex !== null);
        if (response.data.data.length === 0) {
          setManualEntry(true);
        }
      } catch (error) {
        console.error(error);
      }
    } else {
      setSearchedProducts([]);
      setShowResults(false);
    }
  };

  const handleProductClick = (product, index) => {
    const updatedProductList = details?.product_list.map((p, i) =>
      i === index
        ? {
            ...p,
            product_name: product.item_name,
            category: product.category,
            existed_product_id: product.id || null,
          }
        : p,
    );
    setDetails({
      ...details,
      product_list: updatedProductList,
    });

    setManualEntry(false);
    setShowResults(false);
    setFocusedProductIndex(null);
  };

  const handleChangeProductName = (e, index) => {
    const {name, value} = e.target;
    debouncedSearch(e);
    const updatedProduct = details?.product_list.map((product, i) =>
      i === index ? {...product, [name]: value} : product,
    );
    setDetails({...details, product_list: updatedProduct});
  };

  const handleCategoryChange = (index, event) => {
    const {value} = event.target;
    const updatedProductList = details.product_list.map((product, i) =>
      i === index ? {...product, category: value} : product,
    );
    setDetails({...details, product_list: updatedProductList});
    setSelectedCat(value);
  };

  const debouncedSearch = debounce(handleProductSearch, 80);

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // const handleDateChange = (event) => {
  //   const newExpiresOn = event.target.value;
  // };
  const handleSave = async () => {
    console.log(details);
    const supplierPayload = {
      RFQ_id: details.RFQ_id,
      product_list: details.product_list.map((item) => ({
        product_quantity: item.product_quantity,
        is_set_unit_price: item.is_set_unit_price,
        unit_target_price: item.unit_target_price,
      })),
    };
    console.log(JSON.stringify(supplierPayload, undefined, 2));
    if (isSupplier) {
      const token = localStorage.getItem('token');
      try {
        const res = await jwtAxios.post(
          '/quote-api/quote-submit/',
          supplierPayload,
          {
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
              Cookie:
                'csrftoken=ivcb1rO6vXtWDjYztqurXFqBxlfWijyy; sessionid=uiueriqetwn8au7l9fxzf5m4sdos60em',
            },
          },
        );

        console.log(res);
        showSnackbar('success', res?.data?.message);
        navigate(`/dashboard/rfq-details/${id}`);
      } catch (error) {
        showSnackbar('error', error?.response?.data?.message);
      }
    } else {
      console.log(details);
      try {
        const res = await jwtAxios.put(`/quote-api/update-RFQ/?RFQ_id=${id}`, {
          ...details,
          RFQ_author: details?.RFQ_author?.id || null,
        });
        console.log(res);
        showSnackbar('success', res?.data?.message);
        navigate(`/dashboard/rfq-details/${id}`);
      } catch (error) {
        showSnackbar('error', error?.response?.data?.message);
      }
    }
  };

  const handleChange = (event) => {
    const {name, value} = event.target;
    // setDetails({...details, [name]: value});
    setDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const handleProductChange = (index, event) => {
    const {name, value} = event.target;
    // console.log(name, value, typeof value);
    let val;
    name === 'unit_target_price' || name === 'product_quantity'
      ? (val = parseInt(value))
      : value;
    console.log(name, val);
    const updatedProductList = details.product_list.map((product, i) =>
      i === index ? {...product, [name]: val} : product,
    );
    setDetails({...details, product_list: updatedProductList});
  };

  const handleSwitchChange = (index, e) => {
    const {name, checked} = e.target;
    const updatedProductList = details.product_list.map((product, i) =>
      i === index
        ? {...product, [name]: checked, unit_target_price: 0}
        : product,
    );
    setDetails({...details, product_list: updatedProductList});
  };
  const toggleExpand = (index) => {
    setExpanded({...expanded, [index]: !expanded[index]});
  };

  // const handleAddProduct = () => {
  //   const newProduct = {
  //     product_name: '',
  //     category: '',
  //     existed_product_id: '',
  //     is_set_unit_price: false,
  //     unit_target_price: '',
  //     product_quantity: '',
  //     product_image_url: '',
  //   };
  //   setDetails({
  //     ...details,
  //     product_list: [...details.product_list, newProduct],
  //   });
  // };

  const handleDeleteProduct = (index) => {
    const updatedProductList = details.product_list.filter(
      (_, i) => i !== index,
    );
    setDetails({...details, product_list: updatedProductList});
  };

  const showSnackbar = (severity, message) => {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  return (
    <AppCard>
      <SnackbarAlert
        open={snackbarOpen}
        severity={snackbarSeverity}
        message={snackbarMessage}
        onClose={handleCloseSnackbar}
      />
      <Typography variant='h4' gutterBottom>
        Edit RFQ
      </Typography>
      {loading ? (
        <AppLoader />
      ) : (
        <Box>
          {!isSupplier && (
            <TextField
              label='RFQ Author'
              name='RFQ_author'
              value={
                details?.RFQ_author?.first_name +
                  ' ' +
                  details?.RFQ_author?.last_name || ''
              }
              onChange={handleChange}
              disabled={isSupplier}
              fullWidth
              margin='normal'
            />
          )}

          <TextField
            label='Additional Details'
            name='additional_details'
            value={details?.additional_details || ''}
            onChange={handleChange}
            disabled={isSupplier}
            fullWidth
            margin='normal'
          />
          <TextField
            fullWidth
            id='expires_on'
            name='expires_on'
            label='Expires On'
            type='date'
            disabled={isSupplier}
            value={
              details?.expires_on
                ? new Date(details.expires_on).toISOString().split('T')[0]
                : ''
            }
            onChange={handleChange}
            margin='normal'
            InputLabelProps={{shrink: true}}
          />
          <TextField
            fullWidth
            id='shipping_city'
            name='shipping_city'
            label='Shipping City'
            margin='normal'
            value={details?.shipping_city}
            onChange={handleChange}
            disabled={isSupplier}
          />
          <TextField
            fullWidth
            id='shipping_country'
            name='shipping_country'
            label='Shipping Country'
            margin='normal'
            value={details?.shipping_country}
            onChange={handleChange}
            disabled={isSupplier}
          />

          <Divider style={{margin: '20px 0'}} />
          <Typography variant='h6' mb={4}>
            Product List
          </Typography>
          {/* <Button
            startIcon={<Add />}
            onClick={handleAddProduct}
            style={{marginBottom: '10px'}}
          >
            Add Product
          </Button> */}
          {details?.product_list?.map((product, index) => (
            <Paper key={index} elevation={2} style={{marginBottom: '10px'}}>
              <Box
                display='flex'
                justifyContent='space-between'
                alignItems='center'
                px={2}
                py={1}
                bgcolor='#f5f5f5'
                onClick={() => toggleExpand(index)}
                style={{cursor: 'pointer'}}
              >
                <Typography variant='subtitle1'>
                  Product {index + 1}: {product.product_name || 'New Product'}
                </Typography>
                <Box>
                  <IconButton
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteProduct(index);
                    }}
                  >
                    <Delete />
                  </IconButton>
                  {expanded[index] ? <ExpandLess /> : <ExpandMore />}
                </Box>
              </Box>
              <Collapse in={expanded[index]} timeout='auto' unmountOnExit>
                <Box p={2}>
                  {!isSupplier && (
                    <TextField
                      label='Product Name'
                      name='product_name'
                      value={product.product_name || ''}
                      onChange={(e) => handleChangeProductName(e, index)}
                      onClick={() => setFocusedProductIndex(index)}
                      fullWidth
                      disabled={isSupplier}
                      margin='normal'
                      // onBlur={() => setShowResults(false)}
                      // onFocus={() =>
                      //   searchedProducts?.length > 0 && setShowResults(true)
                      // }
                      onBlur={() => {
                        if (focusedProductIndex === index) {
                          setShowResults(false);
                        }
                      }}
                      onFocus={() => {
                        if (focusedProductIndex === index) {
                          setShowResults(true);
                        }
                      }}
                    />
                  )}

                  {showResults && searchedProducts.length > 0 && (
                    <Box
                      style={{
                        position: 'absolute',
                        zIndex: 10,
                        backgroundColor: 'white',
                        boxShadow: '0px 4px 6px rgba(0,0,0,0.1)',
                        borderRadius: '4px',
                        width: '50%',
                        maxHeight: '400px',
                        overflowY: 'auto',
                        marginTop: '4px',
                      }}
                    >
                      {focusedProductIndex === index &&
                        searchedProducts.map((product) => (
                          <Box
                            key={product.id}
                            onMouseDown={() =>
                              handleProductClick(product, index)
                            }
                            style={{
                              padding: '1rem',
                              color: '#000',
                              cursor: 'pointer',
                              // borderBottom: '1px solid #ddd',
                            }}
                            display='flex'
                            alignItems='center'
                            justifyContent='space-between'
                          >
                            <Typography variant='body1'>
                              {product.item_name}
                            </Typography>
                          </Box>
                        ))}
                    </Box>
                  )}
                  {!isSupplier &&
                    (manualEntry ? (
                      <Grid item xs={2}>
                        <Select
                          fullWidth
                          id='category'
                          name='category'
                          label='Category'
                          value={selectedCat}
                          onChange={(e) => handleCategoryChange(index, e)}
                          displayEmpty
                          disabled={isSupplier}
                          inputProps={{'aria-label': 'Category'}}
                          InputLabelProps={{shrink: true}}
                        >
                          {categories.map((category) => (
                            <MenuItem
                              key={`c-${category.id}`}
                              value={category.id}
                            >
                              {category.category_name}
                            </MenuItem>
                          ))}
                        </Select>
                      </Grid>
                    ) : (
                      <TextField
                        fullWidth
                        id='category'
                        name='category'
                        label='Category'
                        disabled={isSupplier}
                        value={product.category || ''}
                        InputLabelProps={{shrink: true}}
                      />
                    ))}

                  {!isSupplier && (
                    <TextField
                      label='Existing Product ID'
                      name='existed_product_id'
                      type='number'
                      value={product.existed_product_id || ''}
                      onChange={(e) => handleProductChange(index, e)}
                      fullWidth
                      margin='normal'
                    />
                  )}
                  <FormControlLabel
                    control={
                      <Switch
                        checked={product.is_set_unit_price}
                        onChange={(e) => handleSwitchChange(index, e)}
                        name='is_set_unit_price'
                        color='primary'
                      />
                    }
                    label='Set Unit Price?'
                  />
                  {/* </Grid> */}
                  <TextField
                    label='Product Quantity'
                    name='product_quantity'
                    type='number'
                    value={product.product_quantity || ''}
                    onChange={(e) => handleProductChange(index, e)}
                    fullWidth
                    margin='normal'
                  />
                  {product.is_set_unit_price ? (
                    <TextField
                      label='Unit Target Price'
                      name='unit_target_price'
                      type='number'
                      value={product.unit_target_price || ''}
                      onChange={(e) => handleProductChange(index, e)}
                      fullWidth
                      margin='normal'
                    />
                  ) : null}
                  {!isSupplier && (
                    <TextField
                      label='Product Image URL'
                      name='product_image_url'
                      value={product.product_image_url || ''}
                      onChange={(e) => handleProductChange(index, e)}
                      hidden={isSupplier}
                      fullWidth
                      margin='normal'
                    />
                  )}
                </Box>
              </Collapse>
            </Paper>
          ))}
          <Box mt={3}>
            <Button variant='contained' color='primary' onClick={handleSave}>
              {isSupplier ? 'Submit Quote' : 'Save Changes'}
            </Button>
            <Button
              variant='outlined'
              color='secondary'
              onClick={() => navigate(`/dashboard/rfq-details/${id}`)}
              style={{marginLeft: '1rem'}}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      )}
    </AppCard>
  );
};

export default EditRfq;
