import {useState, useEffect} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {
  Typography,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Box,
  Stack,
  Switch,
  IconButton,
} from '@mui/material';
import AppCard from '@crema/core/AppCard';
import SnackbarAlert from 'pages/common/SuccessSnackbar';
import jwtAxios from '@crema/services/auth/jwt-auth';
import AppLoader from '@crema/core/AppLoader';
import {useGetQuotesByRFQQuery} from 'redux/rtkQuery/api/QuoteSlice';
import {usePlaceOrderMutation} from 'redux/rtkQuery/api/orderSlice';
import {getSuppliersForProduct} from 'utils/getSuppliersForProduct';
import {calculateTotalPrice} from 'utils/priceCalculate';
import {Delete} from '@mui/icons-material';

const disabledTextFieldStyles = {
  '& .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled': {
    opacity: 1,
    '-webkit-text-fill-color': 'black',
  },
  '& .css-1rpt010-MuiInputBase-input-MuiOutlinedInput-input.Mui-disabled': {
    opacity: 1,
    '-webkit-text-fill-color': 'black',
  },
};

export default function RFQDetails() {
  const {id} = useParams();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showSupplierInfo, setShowSupplierInfo] = useState(false);
  const [selectedSuppliers, setSelectedSuppliers] = useState({});
  const [selectedProducts, setSelectedProducts] = useState({});

  // Supplier order from rfq details
  const [placingQuote, setPlacingQuote] = useState(false);
  const [productItems, setProductItems] = useState([]);

  const {data: quotesResponse, isLoading} = useGetQuotesByRFQQuery(id);
  const [placeOrder, {isLoading: orderLoading}] = usePlaceOrderMutation();

  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem('user'));
  const isCustomer = storedUser?.is_customer;
  const isSupplier = storedUser?.is_supplier;

  useEffect(() => {
    getRFQDetails(id);
  }, [id]);

  useEffect(() => {
    if (showSupplierInfo && details?.product_list) {
      const newSelections = {};
      details.product_list.forEach((product) => {
        const productId = product.existed_product_id;
        const suppliers = getSuppliersForProduct(quotesResponse, productId);
        if (suppliers.length > 0 && !selectedSuppliers[productId]) {
          newSelections[productId] = suppliers[0].Quote_id;
        }
      });
      setSelectedSuppliers((prev) => ({...prev, ...newSelections}));
    }
  }, [showSupplierInfo, details, quotesResponse]);

  const getRFQDetails = async () => {
    try {
      const response = await jwtAxios.get(
        `/quote-api/get?RFQ_id=${id}&_=${new Date().getTime()}`,
      );
      if (response.data?.status === 200) {
        const newDetails = response.data.data;
        setDetails(newDetails);
        setProductItems(newDetails.product_list);
        setLoading(false);

        // Validate and update selected states
        const validProductIds =
          newDetails.product_list?.map((p) => p.existed_product_id) || [];

        // Update selectedProducts
        setSelectedProducts((prev) => {
          const updated = {};
          Object.keys(prev).forEach((id) => {
            if (validProductIds.includes(id)) {
              updated[id] = prev[id];
            }
          });
          return updated;
        });

        // Update selectedSuppliers
        setSelectedSuppliers((prev) => {
          const updated = {};
          details?.product_list?.forEach((product) => {
            const productId = product.existed_product_id;
            const suppliers = getSuppliersForProduct(quotesResponse, productId);
            if (suppliers.length > 0) {
              updated[productId] = suppliers[0].Quote_id;
            }
          });
          return {...prev, ...updated};
        });
      } else {
        throw new Error(response?.message || 'Failed to fetch details');
      }
    } catch (error) {
      showSnackbar('error', 'Error fetching details');
      setLoading(false);
    }
  };

  const handleSupplierSelect = (productId, quoteId) => {
    setSelectedSuppliers((prev) => ({
      ...prev,
      [productId]: quoteId,
    }));
  };
  console.log(selectedSuppliers);

  const handleSubmitOrder = async () => {
    try {
      const selectedProductIds = Object.keys(selectedProducts).filter(
        (productId) => selectedProducts[productId],
      );

      if (selectedProductIds.length === 0) {
        showSnackbar('error', 'Please select at least one product');
        return;
      }

      const payloadMap = new Map();
      const errors = [];

      for (const productId of selectedProductIds) {
        try {
          const quoteId = selectedSuppliers[productId];

          if (!quoteId) {
            errors.push(`Missing supplier for product ${productId}`);
            continue;
          }
          const suppliers = getSuppliersForProduct(quotesResponse, productId);
          const supplier = suppliers.find((s) => s.Quote_id === quoteId);
          if (!supplier) {
            errors.push(`Invalid supplier for product ${productId}`);
            continue;
          }

          const productData = {
            category: supplier.product.category,
            product_name: supplier.product.product_name,
            existed_product_id: productId,
            product_quantity: supplier.product.product_quantity,
            unit_price: supplier.product.unit_target_price,
          };

          if (payloadMap.has(quoteId)) {
            payloadMap.get(quoteId).product_list.push(productData);
          } else {
            payloadMap.set(quoteId, {
              Quote_id: quoteId,
              product_list: [productData],
            });
          }
        } catch (error) {
          errors.push(
            `Error processing product ${productId}: ${error.message}`,
          );
        }
      }

      if (errors.length > 0) {
        showSnackbar('error', errors.join('\n'));
        return;
      }

      if (payloadMap.size === 0) {
        showSnackbar('error', 'No valid products to order');
        return;
      }

      const response = await placeOrder(
        Array.from(payloadMap.values()),
      ).unwrap();
      if (response?.status === 200) {
        showSnackbar(
          'success',
          response?.message || 'Order placed successfully',
        );
        setSelectedProducts({});
        setSelectedSuppliers({});
        await getRFQDetails();
      }
    } catch (error) {
      console.error('Order error:', error);
      showSnackbar('error', error.data?.message || 'Failed to place order');
    }
  };

  const showSnackbar = (severity, message) => {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // Supplier quote submission logic

  const handleSwitchChange = (index, e) => {
    const {name, checked} = e.target;
    const updatedProductList = details.product_list.map((product, i) =>
      i === index
        ? {...product, [name]: checked, unit_target_price: 0}
        : product,
    );
    setDetails({...details, product_list: updatedProductList});
  };

  const handleProductChange = (index, event) => {
    const {name, value} = event.target;
    // console.log(name, value, typeof value);
    let val;

    name === 'unit_target_price' || name === 'product_quantity'
      ? (val = parseInt(value))
      : value;

    if (name === 'product_quantity') {
      const maxQuantity = productItems?.[index]?.product_quantity || 0;
      if (val > maxQuantity) {
        val = maxQuantity; // Restrict input to available stock
      }
    }

    const updatedProductList = details.product_list.map((product, i) =>
      i === index ? {...product, [name]: val} : product,
    );
    setDetails({...details, product_list: updatedProductList});
  };

  const handleDeleteProduct = (index) => {
    const updatedProductList = details.product_list.filter(
      (_, i) => i !== index,
    );
    setDetails({...details, product_list: updatedProductList});
  };

  const handleSubmitQuote = async () => {
    const supplierPayload = {
      RFQ_id: details.RFQ_id,
      product_list: details.product_list.map((item) => ({
        product_quantity: item.product_quantity,
        is_set_unit_price: item.is_set_unit_price,
        unit_target_price: item.unit_target_price,
      })),
    };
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

      showSnackbar('success', res?.data?.message);
      setPlacingQuote(false);

      window.location.reload();
    } catch (error) {
      showSnackbar('error', error?.response?.data?.message);
    }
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
          <Typography variant='h3' mb={5} className='text-gray-500'>
            RFQ Details
          </Typography>
          {!isCustomer && quotesResponse && (
            <Button
              onClick={() => {
                isSupplier
                  ? setPlacingQuote((prev) => !prev)
                  : navigate(`/dashboard/edit-rfq/${id}`);
              }}
            >
              {isSupplier ? 'Place Quote' : 'Edit RFQ'}
            </Button>
          )}
        </div>
        <hr />
        <br />
        <div id='printable-content'>
          {loading ? (
            <AppLoader />
          ) : (
            <Grid container rowSpacing={4} columnSpacing={4}>
              <Grid item xs={6}>
                <TextField
                  label='RFQ ID'
                  value={details?.RFQ_id || ''}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              {!isCustomer && !isSupplier && (
                <Grid item xs={6}>
                  <TextField
                    label='RFQ Author'
                    value={
                      details?.RFQ_author?.first_name +
                        ' ' +
                        details?.RFQ_author?.last_name || 'N/A'
                    }
                    fullWidth
                    disabled
                    sx={disabledTextFieldStyles}
                  />
                </Grid>
              )}

              <Grid item xs={6}>
                <TextField
                  label='Quote Status'
                  value={details?.quote_status || 'N/A'}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label='Received Quote'
                  value={details?.received_quote}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label='Reviewed by Admin'
                  value={details?.is_admin_review ? 'Yes' : 'No'}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label='Created At'
                  value={new Date(details?.created_at).toLocaleString()}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label='Expires On'
                  value={new Date(details?.expires_on).toLocaleString()}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label='Additional Details'
                  value={details?.additional_details || ''}
                  fullWidth
                  disabled
                  sx={{
                    ...disabledTextFieldStyles,
                    // whiteSpace: 'nowrap',
                    // overflow: 'hidden',
                    // textOverflow: 'ellipsis',
                  }}
                  multiline
                />
              </Grid>
              <Grid item xs={12} mt={2}>
                <Typography
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    color: 'gray',
                  }}
                >
                  Shipping Info
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label='Shipping City'
                  value={details?.shipping_city || 'N/A'}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  label='Shipping Country'
                  value={details?.shipping_country || 'N/A'}
                  fullWidth
                  disabled
                  sx={disabledTextFieldStyles}
                />
              </Grid>
              <Grid item xs={12} mt={2}>
                <div className='flex items-center justify-between'>
                  <Typography
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      color: 'gray',
                    }}
                  >
                    Product Info
                  </Typography>
                  {isCustomer && details.is_admin_review && (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={showSupplierInfo}
                          onChange={(e) =>
                            setShowSupplierInfo(e.target.checked)
                          }
                          color='primary'
                        />
                      }
                      label='Show Quotes'
                    />
                  )}
                </div>
              </Grid>

              <Divider />
              <Grid item>
                {' '}
                <TableContainer component={Paper} className='bg-gray-100 mb-4'>
                  <Table>
                    <TableHead className='bg-gray-500'>
                      <TableRow>
                        <TableCell className='text-white'>
                          <strong>SL</strong>
                        </TableCell>
                        <TableCell className='text-white'>
                          <strong>Name</strong>
                        </TableCell>
                        <TableCell className='text-white'>
                          <strong>Quantity</strong>
                        </TableCell>
                        {placingQuote && (
                          <TableCell className='text-white'>
                            <strong>Quote Qty</strong>
                          </TableCell>
                        )}
                        {isSupplier && placingQuote && (
                          <TableCell className='text-white'>
                            <strong>Set unit price</strong>
                          </TableCell>
                        )}
                        <TableCell className='text-white'>
                          <strong>Unit Price</strong>
                        </TableCell>

                        {placingQuote && (
                          <TableCell className='text-white'>
                            <strong>Quote Price</strong>
                          </TableCell>
                        )}
                        {isCustomer && (
                          <>
                            <TableCell className='text-white'>
                              <strong>Quoted Qty</strong>
                            </TableCell>
                            <TableCell className='text-white'>
                              <strong>Supplier</strong>
                            </TableCell>
                            <TableCell className='text-white'>
                              <strong>Total</strong>
                            </TableCell>
                            <TableCell className='text-white'></TableCell>
                          </>
                        )}
                        {isSupplier && (
                          <TableCell className='text-white'>
                            <strong>Action</strong>
                          </TableCell>
                        )}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {details?.product_list.map((product, index) => {
                        const suppliers = getSuppliersForProduct(
                          quotesResponse,
                          product.existed_product_id,
                        );
                        // console.log('suppliers', suppliers);
                        const minPriceSupplier = suppliers[0];
                        const selectedQuoteId =
                          selectedSuppliers[product.existed_product_id] ||
                          (minPriceSupplier?.Quote_id ?? null);
                        const selectedSupplier = suppliers.find(
                          (s) => s.Quote_id === selectedQuoteId,
                        );
                        // Determine which product info to display
                        const displayedProduct =
                          showSupplierInfo && selectedSupplier
                            ? selectedSupplier?.product
                            : product;

                        console.log(selectedSupplier);
                        return (
                          <TableRow key={index}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>
                              {displayedProduct.product_name}
                            </TableCell>
                            {placingQuote ? (
                              <>
                                <TableCell>
                                  {productItems[index].product_quantity}
                                </TableCell>
                                <TableCell>
                                  <TextField
                                    size='small'
                                    label='Product Quantity'
                                    name='product_quantity'
                                    type='number'
                                    value={product.product_quantity || ''}
                                    onChange={(e) =>
                                      handleProductChange(index, e)
                                    }
                                    fullWidth
                                    margin='normal'
                                    className='w-[100px]'
                                    inputProps={{
                                      min: 1,
                                      max:
                                        productItems?.[index]
                                          ?.product_quantity || 1,
                                    }}
                                  />
                                </TableCell>
                              </>
                            ) : (
                              <TableCell>{product.product_quantity}</TableCell>
                            )}
                            {isSupplier && placingQuote && (
                              <TableCell>
                                <FormControlLabel
                                  className='mx-auto'
                                  control={
                                    <Switch
                                      checked={product.is_set_unit_price}
                                      onChange={(e) =>
                                        handleSwitchChange(index, e)
                                      }
                                      name='is_set_unit_price'
                                      color='primary'
                                    />
                                  }
                                />
                              </TableCell>
                            )}
                            {placingQuote && product.is_set_unit_price ? (
                              <>
                                <TableCell>
                                  {productItems[index].unit_target_price}
                                </TableCell>
                                <TableCell>
                                  <TextField
                                    size='small'
                                    label='Unit Target Price'
                                    name='unit_target_price'
                                    type='number'
                                    value={product.unit_target_price || ''}
                                    onChange={(e) =>
                                      handleProductChange(index, e)
                                    }
                                    fullWidth
                                    margin='normal'
                                    className='w-[100px]'
                                  />
                                </TableCell>
                              </>
                            ) : (
                              <TableCell>
                                {displayedProduct.is_set_unit_price
                                  ? `$${product.unit_target_price}`
                                  : 'N/A'}
                              </TableCell>
                            )}

                            {isCustomer && (
                              <>
                                <TableCell>
                                  {showSupplierInfo
                                    ? displayedProduct.product_quantity
                                    : 'N/A'}
                                </TableCell>
                                <TableCell>
                                  {suppliers.length > 0 ? (
                                    <Select
                                      size='small'
                                      value={selectedQuoteId}
                                      onChange={(e) =>
                                        handleSupplierSelect(
                                          product.existed_product_id,
                                          e.target.value,
                                        )
                                      }
                                      fullWidth
                                      variant='outlined'
                                    >
                                      {suppliers.map((supplier) => (
                                        <MenuItem
                                          key={supplier.Quote_id}
                                          value={supplier.Quote_id}
                                        >
                                          Supplier {supplier?.Quote_id} - $
                                          {supplier?.product?.unit_target_price}
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  ) : (
                                    <Typography color='textSecondary'>
                                      No suppliers available
                                    </Typography>
                                  )}
                                </TableCell>
                                <TableCell>
                                  {`$${
                                    selectedSupplier?.product
                                      ?.unit_target_price *
                                    displayedProduct?.product_quantity
                                  }`}
                                </TableCell>
                                <TableCell>
                                  <Checkbox
                                    checked={
                                      !!selectedProducts[
                                        product?.existed_product_id
                                      ]
                                    }
                                    onChange={(e) => {
                                      const productId =
                                        product?.existed_product_id;
                                      setSelectedProducts((prev) => ({
                                        ...prev,
                                        [productId]: e.target.checked,
                                      }));
                                    }}
                                    disabled={!showSupplierInfo}
                                    color='primary'
                                  />
                                </TableCell>
                              </>
                            )}
                            {isSupplier && (
                              <TableCell>
                                <Box>
                                  <IconButton
                                    disabled={!placingQuote}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteProduct(index);
                                    }}
                                  >
                                    <Delete />
                                  </IconButton>
                                </Box>
                              </TableCell>
                            )}
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
                <Grid
                  item
                  xs={12}
                  style={{textAlign: 'right', marginTop: '20px'}}
                >
                  {isCustomer && (
                    <>
                      <Box
                        p={4}
                        mt={3}
                        sx={{
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px',
                          backgroundColor: '#f8f9fa',
                        }}
                      >
                        <Stack spacing={2}>
                          {/* Total Price */}
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '0.75rem',
                            }}
                          >
                            <Typography variant='body1'>
                              Total Price:
                            </Typography>
                            <Typography variant='body1'>
                              $
                              {calculateTotalPrice(
                                selectedProducts,
                                selectedSuppliers,
                                quotesResponse,
                                getSuppliersForProduct,
                              ).totalPrice.toFixed(2)}
                            </Typography>
                          </Box>

                          {/* Commission */}
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                            }}
                          >
                            <Typography variant='body1'>
                              Commission (2%):
                            </Typography>
                            <Typography variant='body1'>
                              $
                              {calculateTotalPrice(
                                selectedProducts,
                                selectedSuppliers,
                                quotesResponse,
                                getSuppliersForProduct,
                              ).commission.toFixed(2)}
                            </Typography>
                          </Box>

                          <Divider />

                          {/* Gross Total */}
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              mt: 1,
                            }}
                          >
                            <Typography variant='body1' sx={{fontWeight: 600}}>
                              Gross total
                            </Typography>
                            <Typography variant='body1' sx={{fontWeight: 600}}>
                              $
                              {calculateTotalPrice(
                                selectedProducts,
                                selectedSuppliers,
                                quotesResponse,
                                getSuppliersForProduct,
                              ).grossTotal.toFixed(2)}
                            </Typography>
                          </Box>

                          {/* VAT */}
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                            }}
                          >
                            <Typography variant='body1' sx={{pl: 2}}>
                              VAT (5%):
                            </Typography>
                            <Typography variant='body1'>
                              $
                              {calculateTotalPrice(
                                selectedProducts,
                                selectedSuppliers,
                                quotesResponse,
                                getSuppliersForProduct,
                              ).vat.toFixed(2)}
                            </Typography>
                          </Box>

                          <Divider />

                          {/* Net Total */}
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              mt: 1,
                            }}
                          >
                            <Typography variant='h6' sx={{fontWeight: 700}}>
                              Net total:
                            </Typography>
                            <Typography
                              variant='h6'
                              sx={{fontWeight: 700, color: 'primary.main'}}
                            >
                              $
                              {calculateTotalPrice(
                                selectedProducts,
                                selectedSuppliers,
                                quotesResponse,
                                getSuppliersForProduct,
                              ).netTotal.toFixed(2)}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                      <Button
                        variant='contained'
                        color='primary'
                        onClick={handleSubmitOrder}
                        className='mt-4'
                        disabled={
                          Object.keys(selectedProducts).filter(
                            (productId) => selectedProducts[productId],
                          ).length === 0 || orderLoading
                        }
                      >
                        {orderLoading ? 'Submitting Order...' : 'Submit Order'}
                      </Button>
                    </>
                  )}
                </Grid>
              </Grid>
              <Divider />
            </Grid>
          )}
        </div>
        <Box mt={3} className='flex justify-end'>
          {placingQuote && (
            <>
              <Button
                variant='contained'
                color='primary'
                onClick={handleSubmitQuote}
              >
                Submit Quote
              </Button>
              <Button
                variant='outlined'
                color='secondary'
                onClick={() => setPlacingQuote(false)}
                style={{marginLeft: '1rem'}}
              >
                Cancel
              </Button>
            </>
          )}
        </Box>
      </AppCard>
    </div>
  );
}
