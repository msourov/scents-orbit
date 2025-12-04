import {
  Typography,
  Skeleton,
  Grid,
  Box,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import moment from 'moment';
import jwtAxios from '@crema/services/auth/jwt-auth';
import {styled} from '@mui/system';

const StyledCard = styled(Card)(({theme}) => ({
  borderRadius: '12px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  padding: theme.spacing(3),
  backgroundColor: theme.palette.background.paper,
  marginBottom: theme.spacing(3),
}));

const SectionTitle = styled(Typography)(({theme}) => ({
  fontWeight: 400,
  fontSize: '1.25rem',
  color: theme.palette.text.primary,
}));

const InfoValue = styled(Typography)(({theme}) => ({
  fontSize: '1rem',
  color: theme.palette.text.secondary,
}));

const InfoLabel = styled(Typography)(({theme}) => ({
  fontSize: '0.875rem',
  color: theme.palette.text.disabled,
  fontWeight: 500,
}));

const CategoryChain = styled(Typography)(({theme}) => ({
  fontSize: '1rem',
  color: theme.palette.text.secondary,
  fontWeight: 500,
}));

const InfoBlock = styled(Box)(({theme}) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.palette.grey[50],
  borderRadius: '8px',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  marginBottom: theme.spacing(2),
}));

const renderSkeleton = () => (
  <Box display='flex' flexDirection='column' py={2} gap={2}>
    <Skeleton variant='rectangular' width='40%' height={12} />
    <Skeleton variant='rectangular' width='90%' height={12} />
    <Skeleton variant='rectangular' width='60%' height={12} />
  </Box>
);

export default function ProductDetails() {
  const {id} = useParams();
  const [productDetail, setProductDetail] = useState({});
  const [loading, setLoading] = useState(true);

  const getProductDetail = async () => {
    let productId = id;
    try {
      const response = await jwtAxios.get('/product-api/product', {
        params: {product_id: productId},
      });

      if (response.data.success) {
        setProductDetail(response.data.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductDetail();
  }, []);

  return (
    <Box mt={4} px={3}>
      <Typography variant='h2' gutterBottom color='primary'>
        Product Details
      </Typography>

      <Grid container spacing={3}>
        {/* Product Info Section */}
        <Grid item xs={12} md={6}>
          <StyledCard>
            <CardContent>
              <SectionTitle>Product Info</SectionTitle>
              <Divider sx={{marginBottom: 2}} />
              {loading ? (
                renderSkeleton()
              ) : (
                <Box>
                  <InfoBlock>
                    {loading ? (
                      renderSkeleton()
                    ) : (
                      <Box>
                        <Box display='flex' alignItems='center'>
                          <CategoryChain className='text-blue-400 text-sm font-medium'>
                            {productDetail?.category?.category_name}
                            {' > '}
                            {productDetail?.subcategory_1?.subCategory_1_name}
                            {' > '}
                            {productDetail?.subcategory_2?.subCategory_2_name}
                            {' > '}
                            {productDetail?.subcategory_3?.subCategory_3_name}
                          </CategoryChain>
                        </Box>
                      </Box>
                    )}
                    {/* </CardContent> */}
                    <Box className='flex space-x-2'>
                      <InfoLabel>Name:</InfoLabel>
                      <InfoValue>{productDetail?.item_name}</InfoValue>
                    </Box>
                    <Box className='flex space-x-2'>
                      <InfoLabel>Brand:</InfoLabel>
                      <InfoValue>{productDetail?.brand_name}</InfoValue>
                    </Box>
                    <Box className='flex space-x-2'>
                      <InfoLabel>Gender:</InfoLabel>
                      <InfoValue>{productDetail?.gender}</InfoValue>
                    </Box>
                    <Box className='flex space-x-2'>
                      <InfoLabel>Size:</InfoLabel>
                      <InfoValue>{productDetail?.size}</InfoValue>
                    </Box>
                    <Box className='flex space-x-2'>
                      <InfoLabel>Avg Price:</InfoLabel>
                      <InfoValue>{`$${productDetail?.market_avg_price}`}</InfoValue>
                    </Box>
                  </InfoBlock>
                </Box>
              )}
            </CardContent>
          </StyledCard>
        </Grid>

        {/* Additional Info Section */}
        <Grid item xs={12}>
          <StyledCard>
            <CardContent>
              <SectionTitle>Additional Info</SectionTitle>
              <Divider sx={{marginBottom: 2}} />
              {loading ? (
                renderSkeleton()
              ) : (
                <Box>
                  <InfoBlock>
                    <Box display='flex' alignItems='center'>
                      <InfoLabel>Updated:</InfoLabel>
                      <InfoValue>
                        {moment(productDetail?.updated_at, 'YYYY-MM-DD').format(
                          'DD-MM-YYYY',
                        )}
                      </InfoValue>
                      <InfoLabel>Updated:</InfoLabel>
                      <InfoValue>
                        {moment(productDetail?.updated_at, 'YYYY-MM-DD').format(
                          'DD-MM-YYYY',
                        )}
                      </InfoValue>
                    </Box>
                  </InfoBlock>
                </Box>
              )}
            </CardContent>
          </StyledCard>
        </Grid>
      </Grid>
    </Box>
  );
}
