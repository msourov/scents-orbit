import AppCard from '@crema/core/AppCard';
import {
  Button,
  TextField,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';
import {useEffect, useState} from 'react';
import ProductTable from './ProductTable';
import {Link as RouterLink} from 'react-router-dom';
import Pagination from '@mui/material/Pagination';
import {MdCreate} from 'react-icons/md';
import TableHeading from './ProductTable/TableHeading';
import CommonSkeleton from '@crema/core/AppSkeleton/CommonSkeleton';
import {
  useGetProductsQuery,
  useSearchProductQuery,
} from 'redux/rtkQuery/api/productSlice';
import {useAuthMethod} from '@crema/utility/AuthHooks';
import SearchIcon from '@mui/icons-material/Search';
import jwtAxios from '@crema/services/auth/jwt-auth';

const Analytics = () => {
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [userData, setUserData] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [existedDraftIds, setExistedDraftIds] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');

  const {logout} = useAuthMethod();

  const {data, isLoading, isFetching, error} = useGetProductsQuery(currentPage);
  const pagination = data?.pagination || {
    total_pages: 1,
    current_page: 1,
  };

  const {data: searchedData} = useSearchProductQuery(inputValue, {
    skip: inputValue.length === 0,
  });

  console.log(isLoading);

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
  };

  const getCategories = async () => {
    try {
      const res = await jwtAxios.get('/product-api/cat-get/');
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };
  useEffect(() => {
    getCategories();
  }, []);

  useEffect(() => {
    if (error?.status === 401) {
      logout();
    }

    if (data) {
      // Update draft IDs from the backend response
      const draftProductIds = data?.draft_product.map(
        (item) => item.product_id,
      );
      setExistedDraftIds(draftProductIds);
      // Merge draft status with products
      const updatedProducts = data?.data.map((product) => ({
        ...product,
        isDraft: draftProductIds?.includes(product.id),
      }));
      setProducts(updatedProducts);
      setTotalPages(data.totalPages || 1);
    }
  }, [data, error, logout]);

  useEffect(() => {
    const processProducts = (sourceData) => {
      if (!sourceData?.data) return [];
      return sourceData.data
        .filter(
          (product) =>
            // Apply both category filter and input search filter
            (category ? product?.category?.category_name === category : true) &&
            (inputValue
              ? product.item_name
                  .toLowerCase()
                  .includes(inputValue.toLowerCase())
              : true),
        )
        .map((product) => ({
          ...product,
          isDraft: existedDraftIds.includes(product.id),
        }));
    };

    if (inputValue.length === 0 && category === '') {
      // If no input value or category is selected, use the full data set
      setProducts(processProducts(data));
    } else if (searchedData?.data) {
      // Apply the search filter if input is provided
      setProducts(processProducts(searchedData));
    } else {
      // Use the default data set if no search or category filter is applied
      setProducts(processProducts(data));
    }
  }, [searchedData, inputValue, data, existedDraftIds, category]);

  const handleDraftSaved = (productIds) => {
    setExistedDraftIds((prev) => [...prev, productIds]);
  };

  const handleProductSearch = (event) => {
    const query = event.target.value;
    setInputValue(query);
  };

  useEffect(() => {
    const storedUserData = localStorage.getItem('user');
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    }
  }, []);

  const isCustomer = userData?.is_customer;

  return (
    <AppCard>
      <div className='flex flex-col lg:flex-row space-y-6 lg:space-y-0 items-center justify-between mt-4 mb-10'>
        {!userData?.is_customer && (
          <div className='flex space-x-4'>
            <RouterLink
              to='/dashboards/catalog/add-single-product'
              underline='none'
            >
              <Button
                variant='contained'
                color='primary'
                sx={{display: 'flex', alignItems: 'center'}}
              >
                <MdCreate style={{margin: '5px'}} />
                Add Single Product
              </Button>
            </RouterLink>
            <RouterLink
              to='/dashboards/catalog/add-bulk-product'
              underline='none'
            >
              <Button
                variant='contained'
                color='primary'
                sx={{display: 'flex', alignItems: 'center'}}
              >
                <MdCreate style={{margin: '5px'}} />
                Add Bulk Product
              </Button>
            </RouterLink>
            {userData?.role === 'admin' && (
              <RouterLink
                to='/dashboards/catalog/add-product-category'
                underline='none'
              >
                <Button
                  variant='contained'
                  color='secondary'
                  sx={{display: 'flex', alignItems: 'center'}}
                >
                  <MdCreate style={{margin: '5px'}} />
                  Add Category
                </Button>
              </RouterLink>
            )}
          </div>
        )}
        <div className='flex justify-end gap-4'>
          <TextField
            fullWidth
            variant='outlined'
            size='small'
            id='product_name'
            name='product_name'
            label='Search Product'
            value={inputValue}
            onChange={handleProductSearch}
            className='w-[25vw]'
            InputProps={{
              startAdornment: <SearchIcon className='text-gray-500 mr-2' />,
            }}
          />
          <FormControl sx={{minWidth: 200}} variant='outlined'>
            <InputLabel shrink id='category-label'>
              Category
            </InputLabel>
            <Select
              size='small'
              labelId='category-label'
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              displayEmpty
              notched
            >
              <MenuItem value=''>All</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.category_name}>
                  {cat.category_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
      </div>

      <div style={{width: '100%'}}>
        {isLoading || isFetching ? (
          <>
            <CommonSkeleton
              TableHeading={TableHeading}
              colLength={10}
              rowCount={10}
            />
          </>
        ) : (
          <ProductTable
            productList={products}
            currentPage={currentPage}
            isCustomer={isCustomer}
            onDraftSaved={handleDraftSaved}
            selectedCat={category}
          />
        )}
        <Pagination
          sx={{margin: '20px'}}
          count={pagination.total_pages}
          page={pagination.current_page}
          onChange={handlePageChange}
          variant='outlined'
          shape='rounded'
        />
      </div>
    </AppCard>
  );
};

export default Analytics;
