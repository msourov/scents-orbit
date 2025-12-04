import AppCard from '@crema/core/AppCard';
import {
  Skeleton,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import React, {useEffect, useState} from 'react';
import Pagination from '@mui/material/Pagination';
import jwtAxios from '@crema/services/auth/jwt-auth';
import TableHeading from 'pages/dashboards/ProductModule/ProductTable/TableHeading';
import DraftOrderTable from './DraftOrderTable';

const DraftOrder = () => {
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getProducts(currentPage);
  }, [currentPage]);

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
  };

  const getProducts = async (page) => {
    setLoading(true);
    try {
      const perPage = 10;

      const response = await jwtAxios.get(`/order-api/get-draft/`, {
        params: {
          page,
          perPage,
        },
      });
      setProducts(response?.data?.data?.product_details || []);
      setTotalPages(response?.data?.data?.total_pages || 1);
    } catch (error) {
      console.error('Error:', error.message);
    } finally {
      setLoading(false);
    }
  };

  // Refresh drafts list after update
  const onDraftsUpdated = () => {
    getProducts(currentPage);
  };

  console.log('products', products);

  const renderTableSkeleton = () => (
    <>
      <TableHead>
        <TableHeading />
      </TableHead>
      <TableBody>
        {Array.from({length: 10}).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {Array.from({length: 7}).map((_, colIndex) => (
              <TableCell key={colIndex}>
                <Skeleton
                  variant='rectangular'
                  animation='wave'
                  width={'7vw'}
                  height={15}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </>
  );

  return (
    <AppCard>
      {loading ? (
        renderTableSkeleton()
      ) : (
        <DraftOrderTable
          draftOrderList={products}
          onDraftsUpdated={onDraftsUpdated}
        />
      )}
      <Pagination
        sx={{margin: '20px'}}
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        variant='outlined'
        shape='rounded'
      />
    </AppCard>
  );
};

export default DraftOrder;
