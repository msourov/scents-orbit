/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, {useEffect, useRef, useState} from 'react';
import {
  TextField,
  Grid,
  Paper,
  Typography,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import jwtAxios from '@crema/services/auth/jwt-auth';

const RFQForm = ({
  formId,
  deleteForm,
  updateFormData,
  // formData,
  categories,
  length,
}) => {
  const [productInfo, setProductInfo] = useState({});
  const [priceSwitch, setPriceSwitch] = useState(false);
  const [targetPrice, setTargetPrice] = useState(null);
  const [searchedProducts, setSearchedProducts] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [manualEntry, setManualEntry] = useState(false);

  const [catName, setCatName] = useState('');
  const [selectedCat, setSelectedCat] = useState('');

  const debounceTimeout = useRef(null);

  useEffect(() => {
    updateFormData(formId, {
      ...productInfo,
      is_set_unit_price: priceSwitch,
      unit_target_price: targetPrice,
      // unit_target_price:
      //
      // is_set_unit_price,
      // quantity,
      // targetPrice,
    });
  }, [productInfo]);

  useEffect(() => {
    if (categories.length > 0 && productInfo.category) {
      const categoryObj = categories.find(
        (item) => item.id === productInfo.category,
      );
      setCatName(categoryObj ? categoryObj.category_name : '');
    }
  }, [categories, productInfo]);

  // useEffect(() => {
  //   if (formData) {
  //     setProductInfo(formData);
  //     setPriceSwitch(!!formData.is_set_unit_price);
  //   }
  // }, [formData]);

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
        setSearchedProducts(response.data.data);
        if (response.data.data.length === 0) {
          setManualEntry(true);
        }
        setShowResults(true);
      } catch (error) {
        console.error(error);
      }
    } else {
      setSearchedProducts([]);
      setShowResults(false);
    }
  };
  // console.log('manualEntry', manualEntry);
  const debouncedSearch = debounce(handleProductSearch, 10);

  const handleChangeProductName = (event) => {
    const {name, value} = event.target;
    setProductInfo((prevProductInfo) => ({
      ...prevProductInfo,
      [name]: value,
    }));
    debouncedSearch(event);
  };

  const handleProductClick = (product) => {
    console.log(product);
    setManualEntry(false);
    setProductInfo({
      product_name: product.item_name,
      category: product.category,
      existed_product_id: product.id || null,
      brand: product.brand_name,
      size: product.size,
    });
    setSelectedCat(product?.category?.id);
    setShowResults(false);
  };

  const handleSwitchChange = (event) => {
    setPriceSwitch((prev) => !prev);
    setProductInfo((prevProductInfo) => ({
      ...prevProductInfo,
      [event.target.name]: event.target.checked,
    }));
  };

  const handleCategoryChange = (event) => {
    const {name, value} = event.target;
    // const selectedCatID = parseInt(event.target.value);
    setProductInfo((prevProductInfo) => ({
      ...prevProductInfo,
      [name]: value,
    }));
    // setSelectedCat(selectedCatID);
  };
  // console.log('length', length);
  const handleQuantityChange = (event) => {
    const {name, value} = event.target;
    const parsedValue = value === '' || isNaN(value) ? '' : parseInt(value, 10);

    setProductInfo((prevProductInfo) => ({
      ...prevProductInfo,
      [name]: parsedValue > 0 ? parsedValue : '',
    }));
  };
  const handleTargetPrice = (event) => {
    const {name, value} = event.target;
    const parsedValue = value === '' || isNaN(value) ? '' : parseInt(value, 10);

    setProductInfo((prevProductInfo) => ({
      ...prevProductInfo,
      [name]: parsedValue > 0 ? parsedValue : '',
    }));
  };

  console.log('productInfo', productInfo);

  return (
    // <Box>
    <Grid container justifyContent='center' sx={{width: '100%'}}>
      <Grid item xs={12} sm={12} md={12} sx={{width: '100%', maxWidth: '100%'}}>
        <Paper sx={{p: 4, borderRadius: 0}}>
          <form>
            <Grid container spacing={2}>
              <Grid item xs={2.5}>
                <TextField
                  fullWidth
                  id='product_name'
                  name='product_name'
                  label='Product Name'
                  value={productInfo.product_name || ''}
                  required
                  onChange={handleChangeProductName}
                  onBlur={() => setShowResults(false)}
                  onFocus={() =>
                    searchedProducts?.length > 0 && setShowResults(true)
                  }
                />
              </Grid>
              {showResults && searchedProducts?.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    zIndex: 10,
                    backgroundColor: 'white',
                    boxShadow: '0px 4px 6px rgba(0,0,0,0.1)',
                    borderRadius: '4px',
                    width: '45%',
                    maxHeight: '400px',
                    overflowY: 'auto',
                    marginTop: '4rem',
                  }}
                >
                  <List>
                    {searchedProducts.map((product) => (
                      <ListItem
                        button
                        key={product.id}
                        onMouseDown={() => handleProductClick(product)}
                      >
                        <ListItemText primary={product.item_name} />
                      </ListItem>
                    ))}
                  </List>
                </div>
              )}

              {manualEntry ? (
                <Grid item xs={2}>
                  {/* <InputLabel id='Category-label'>Category</InputLabel> */}
                  <Select
                    fullWidth
                    id='category'
                    name='category'
                    label='Category'
                    value={productInfo?.category}
                    onChange={handleCategoryChange}
                    required
                    displayEmpty
                    inputProps={{'aria-label': 'Category'}}
                    InputLabelProps={{shrink: true}}
                  >
                    {categories.map((category) => (
                      <MenuItem key={`c-${category.id}`} value={category.id}>
                        {category.category_name}
                      </MenuItem>
                    ))}
                  </Select>
                </Grid>
              ) : (
                <>
                  <Grid item xs={2}>
                    <TextField
                      fullWidth
                      id='category'
                      name='category'
                      label='Category'
                      value={productInfo?.category?.category_name || ''}
                      required
                      InputLabelProps={{shrink: true}}
                    />
                  </Grid>
                  <Grid item xs={2}>
                    <TextField
                      fullWidth
                      id='brand'
                      name='brand'
                      label='Brand'
                      value={productInfo?.brand || ''}
                      required
                      InputLabelProps={{shrink: true}}
                    />
                  </Grid>
                  <Grid item xs={1}>
                    <TextField
                      fullWidth
                      id='size'
                      name='size'
                      label='Size'
                      value={productInfo?.size || ''}
                      required
                      InputLabelProps={{shrink: true}}
                    />
                  </Grid>
                </>
              )}

              <Grid item xs={1.5} ml={2} style={{outline: true}}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={priceSwitch || false}
                      onChange={handleSwitchChange}
                      name='is_set_unit_price'
                      color='primary'
                    />
                  }
                  label='Set Unit Price?'
                />
              </Grid>
              <Grid item xs={1}>
                <TextField
                  // fullWidth
                  id='product_quantity'
                  name='product_quantity'
                  label='Product Quantity'
                  value={productInfo?.product_quantity}
                  required
                  onChange={handleQuantityChange}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
              {priceSwitch && (
                <Grid item xs={1}>
                  <TextField
                    fullWidth
                    id='unit_target_price'
                    name='unit_target_price'
                    label='Unit Target Price'
                    value={productInfo?.unit_target_price || ''}
                    onChange={handleTargetPrice}
                    disabled={!priceSwitch}
                    InputLabelProps={{
                      shrink: true,
                    }}
                    required
                  />
                </Grid>
              )}

              {productInfo?.unit_target_price && (
                <Grid item xs={12}>
                  <Typography
                    variant='h5'
                    my={4}
                    style={{
                      textAlign: 'center',
                      margin: 'auto',
                      // marginTop: '1rem',
                      marginBottom: '-2.5rem',
                    }}
                  >
                    Total ={' '}
                    {productInfo?.unit_target_price *
                      productInfo?.product_quantity}
                  </Typography>
                </Grid>
              )}

              {/* <br /> */}
              <Grid
                item
                xs={12}
                sm='auto'
                sx={{
                  display: 'flex',
                  justifyContent: 'right',
                  ml: 'auto',
                  mt: 'auto',
                }}
              >
                <Button
                  variant='text'
                  color='error'
                  size='small'
                  disabled={length === 0}
                  onClick={() => deleteForm(formId)}
                >
                  <DeleteIcon />
                </Button>
              </Grid>
              {/* <Grid item xs={12} sx={{textAlign: 'right', mt: 2}}>
                <Button type='submit' variant='contained' color='primary'>
                  Submit
                </Button>
              </Grid> */}
            </Grid>
          </form>
        </Paper>
      </Grid>
    </Grid>
    // </Box>
  );
};

export default RFQForm;
