import {useParams} from 'react-router-dom';
import {useGetOrderDetailQuery} from 'redux/rtkQuery/api/orderSlice';
import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Card,
  CardContent,
  Grid,
  Avatar,
  Typography,
} from '@mui/material';
import AppLoader from '@crema/core/AppLoader';

const OrderDetail = () => {
  const {id} = useParams();
  const {data, isLoading, error} = useGetOrderDetailQuery(id);
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'admin';
  const isSupplier = user?.is_supplier;
  const orderDetail = data?.data;

  if (isLoading) return <AppLoader />;
  if (error) return <p>Something went wrong: {error.message}</p>;

  // const calculateOrderSummary = (items) => {
  //   const totalPrice =
  //     items?.reduce(
  //       (sum, item) => sum + parseFloat(item.item_total_price),
  //       0,
  //     ) || 0;

  //   const commission = totalPrice * 0.02;
  //   const grossTotal = totalPrice + commission;
  //   const vat = grossTotal * 0.05;
  //   const netTotal = grossTotal + vat;

  //   return {
  //     totalPrice: Number(totalPrice.toFixed(2)),
  //     commission: Number(commission.toFixed(2)),
  //     grossTotal: Number(grossTotal.toFixed(2)),
  //     vat: Number(vat.toFixed(2)),
  //     netTotal: Number(netTotal.toFixed(2)),
  //   };
  // };
  const calculateOrderSummary = () => {
    // For admin: sum all products across all suppliers
    let allProducts = [];

    if (isAdmin) {
      // Admin: Extract all products from the nested structure
      allProducts = orderDetail?.items?.flatMap((item) => item.products) || [];
    } else {
      // Non-Admin: Items are already the products
      allProducts = orderDetail?.items || [];
    }

    const totalPrice = allProducts.reduce(
      (sum, product) => sum + parseFloat(product.item_total_price),
      0,
    );

    const commission = totalPrice * 0.02;
    const grossTotal = totalPrice + commission;
    const vat = grossTotal * 0.05;
    const netTotal = grossTotal + vat;

    return {
      totalPrice: Number(totalPrice.toFixed(2)),
      commission: Number(commission.toFixed(2)),
      grossTotal: Number(grossTotal.toFixed(2)),
      vat: Number(vat.toFixed(2)),
      netTotal: Number(netTotal.toFixed(2)),
    };
  };

  const orderSummary = calculateOrderSummary();

  return (
    <>
      {orderDetail?.customer && (
        <Card sx={{mb: 3, p: 2}}>
          <CardContent>
            <Grid container spacing={2} alignItems='center'>
              <Grid item>
                <Avatar
                  src={
                    orderDetail?.customer?.user_profile_img ||
                    '/default-avatar.png'
                  }
                  alt={orderDetail?.customer?.first_name}
                  sx={{width: 80, height: 80}}
                />
              </Grid>
              <Grid item xs>
                <Typography variant='h4'>
                  {orderDetail?.customer?.first_name}{' '}
                  {orderDetail?.customer?.last_name}
                </Typography>
                <Typography variant='body1' color='textSecondary'>
                  {orderDetail?.customer?.email}
                </Typography>
                <Typography variant='body1' color='textSecondary'>
                  📞 {orderDetail?.customer?.phone_no}
                </Typography>
                <Typography variant='body1'>
                  📍 {orderDetail?.customer?.shipping_address.address_line},{' '}
                  {orderDetail?.customer?.shipping_address.city},{' '}
                  {orderDetail?.customer?.shipping_address.country}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {isAdmin && (
                <TableCell>
                  <strong>Supplier</strong>
                </TableCell>
              )}
              <TableCell>
                <strong>Product</strong>
              </TableCell>
              <TableCell>
                <strong>Quantity</strong>
              </TableCell>
              <TableCell>
                <strong>Unit Price</strong>
              </TableCell>
              <TableCell>
                <strong>Total Price</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isAdmin
              ? orderDetail?.items?.map((supplierGroup) =>
                  supplierGroup.products.map((product, index) => (
                    <TableRow
                      key={`${supplierGroup.supplier.id}-${product.id}`}
                    >
                      {index === 0 && (
                        <TableCell rowSpan={supplierGroup.products.length}>
                          {supplierGroup.supplier.first_name}{' '}
                          {supplierGroup.supplier.last_name}
                          <br />
                          <Typography variant='body2' color='text.secondary'>
                            📍{' '}
                            {
                              supplierGroup.supplier.shipping_address
                                .address_line
                            }
                            , {supplierGroup.supplier.shipping_address.city}
                          </Typography>
                        </TableCell>
                      )}
                      <TableCell>{product.product_name}</TableCell>
                      <TableCell>{product.product_quantity}</TableCell>
                      <TableCell>${product.unit_price}</TableCell>
                      <TableCell>${product.item_total_price}</TableCell>
                    </TableRow>
                  )),
                )
              : orderDetail?.items?.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>{product.product_name}</TableCell>
                    <TableCell>{product.product_quantity}</TableCell>
                    <TableCell>{product.unit_price}</TableCell>
                    <TableCell>{product.item_total_price}</TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Card sx={{mt: 3, p: 2}}>
        <CardContent>
          <Typography
            variant='h5'
            sx={{textAlign: 'center', marginBottom: '20px'}}
          >
            Order Summary
          </Typography>
          <TableContainer component={Paper} sx={{mt: 2}}>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <strong>Subtotal:</strong>
                  </TableCell>
                  <TableCell>${orderSummary.totalPrice}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Commission (2%):</strong>
                  </TableCell>
                  <TableCell>${orderSummary.commission}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Gross Total:</strong>
                  </TableCell>
                  <TableCell>${orderSummary.grossTotal}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>VAT (5%):</strong>
                  </TableCell>
                  <TableCell>${orderSummary.vat}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Net Total:</strong>
                  </TableCell>
                  <TableCell>
                    <strong>${orderSummary.netTotal}</strong>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </>
  );
};

export default OrderDetail;
