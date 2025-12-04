import {useState} from 'react';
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
  Grid,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
} from '@mui/material';
import AppCard from '@crema/core/AppCard';
import SnackbarAlert from 'pages/common/SuccessSnackbar';
import {useParams} from 'react-router-dom';
import {useGetQuotesByRFQQuery} from 'redux/rtkQuery/api/QuoteSlice';
import {usePlaceOrderMutation} from 'redux/rtkQuery/api/orderSlice';
import AppLoader from '@crema/core/AppLoader';

const groupProductsByName = (quotes) => {
  const productMap = {};
  quotes.forEach((quote) => {
    quote.product_list.forEach((product) => {
      const key = product.product_name;
      if (!productMap[key]) {
        productMap[key] = [];
      }
      productMap[key].push({
        ...product,
        quote_id: quote.Quote_id,
        created_at: quote.created_at,
        updated_at: quote.updated_at,
        quote_status: quote.quote_status,
        is_customer_review: quote.is_customer_review,
        rfq: quote.rfq,
      });
    });
  });
  return productMap;
};

const transform = (data) => {
  const result = Object.values(data).reduce((acc, current) => {
    const key = current.quote_id;
    if (!acc[key]) {
      acc[key] = {
        Quote_id: key,
        product_list: [],
      };
    }

    const {
      category,
      product_name,
      product_quantity,
      unit_target_price,
      existed_product_id,
    } = current;

    acc[key].product_list.push({
      category,
      product_name,
      product_quantity,
      unit_price: unit_target_price,
      existed_product_id,
    });

    return acc;
  }, []);

  return result;
};

// eslint-disable-next-line react/prop-types
export default function QuoteDetails() {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [selectedProducts, setSelectedProducts] = useState({});
  const {id} = useParams();
  const {data: quotesResponse, isLoading} = useGetQuotesByRFQQuery(id);
  const [placeOrder, {isLoading: orderLoading}] = usePlaceOrderMutation();

  const showSnackbar = (severity, message) => {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };
  console.log(selectedProducts);
  const handleProductSelect = (productName, productDetails) => {
    console.log(productName, productDetails);
    setSelectedProducts((prevSelected) => ({
      ...prevSelected,
      [productName]: productDetails,
    }));
  };

  if (isLoading) {
    return <AppLoader />;
  }

  if (!quotesResponse?.data?.length) {
    return (
      <Typography variant='h6' color='textSecondary'>
        No Data Available
      </Typography>
    );
  }
  const groupedProducts = groupProductsByName(quotesResponse.data);

  const handleOrder = async () => {
    const preparedData = Object.values(transform(selectedProducts));
    console.log(JSON.stringify(preparedData, undefined, 2));
    try {
      const response = await placeOrder(preparedData).unwrap();
      console.log(response);
      if (response?.status === 200) {
        showSnackbar('success', response?.message);
        // navigate(-1);
      }
    } catch (error) {
      console.log(error);
      showSnackbar('error', "Can't place order");
    } finally {
      setSelectedProducts({});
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
        <Typography variant='h3' mb={5}>
          Select Products to Place Order
        </Typography>
        <Divider />
        <br />

        {/* Display grouped products */}
        <Grid container spacing={2}>
          {Object.keys(groupedProducts).map((productName, index) => (
            <Grid item xs={12} key={index}>
              <Typography variant='h6' mt={2} mb={1}>
                {productName}
              </Typography>
              <FormControl fullWidth>
                {!selectedProducts[productName] && (
                  <InputLabel>Select a Product Option</InputLabel>
                )}
                <Select
                  value={selectedProducts[productName] || ''}
                  onChange={(e) =>
                    handleProductSelect(productName, e.target.value)
                  }
                  renderValue={(selected) =>
                    selected ? `Product: ${productName}` : ''
                  } // This will show only the product name as the selected value
                >
                  {groupedProducts[productName].map((product, idx) => (
                    <MenuItem key={idx} value={product}>
                      <Typography variant='body2'>
                        Price: {product.unit_target_price} | Quantity:{' '}
                        {product.product_quantity} | Quote ID:{' '}
                        {product.quote_id}
                      </Typography>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          ))}
        </Grid>
        <Divider />

        {/* Display selected products */}
        <Typography
          variant='h5'
          className='mt-6 text-blue-500 text-center border bg-gray-300 py-2'
        >
          Selected Products
        </Typography>
        {Object.keys(selectedProducts).length === 0 ? (
          <Typography className='text-gray-400 text-center my-8'>
            No products selected
          </Typography>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>Quote ID</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Customer Review</TableCell>
                  <TableCell>RFQ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.keys(selectedProducts).map((productName, idx) => {
                  const product = selectedProducts[productName];
                  return (
                    <TableRow key={idx}>
                      <TableCell>{productName}</TableCell>
                      <TableCell>{product.unit_target_price}</TableCell>
                      <TableCell>{product.product_quantity}</TableCell>
                      <TableCell>{product.quote_id}</TableCell>
                      <TableCell>{product.quote_status}</TableCell>
                      <TableCell>
                        {product.is_customer_review ? 'Yes' : 'No'}
                      </TableCell>
                      <TableCell>{product.rfq.RFQ_id}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <Button
              variant='contained'
              onClick={handleOrder}
              style={{margin: '1rem', float: 'right'}}
              disabled={orderLoading}
            >
              Order
            </Button>
          </TableContainer>
        )}
      </AppCard>
    </div>
  );
}
