import React, {useState} from 'react';
import {
  Skeleton,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import Pagination from '@mui/material/Pagination';
import AppCard from '@crema/core/AppCard';
import {useGetOrdersByUserQuery} from 'redux/rtkQuery/api/orderSlice';
import TableHeading from './OrderTable/TableHeading';
import OrderTable from './OrderTable';
import CommonSkeleton from '@crema/core/AppSkeleton/CommonSkeleton';

const QuoteList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const {
    data: orders = [],
    isLoading,
    isError,
    error,
  } = useGetOrdersByUserQuery();

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
  };
  const sortedOrders = orders?.data
    ? [...orders.data].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at),
      )
    : [];

  const renderTableSkeleton = () => (
    <>
      <TableHead>
        <TableHeading />
      </TableHead>
      <TableBody>
        {Array.from({length: 12}).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {Array.from({length: 5}).map((_, colIndex) => (
              <TableCell key={colIndex}>
                <Skeleton
                  variant='rectangular'
                  animation='wave'
                  width='12vw'
                  height={15}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </>
  );

  const isAdmin = JSON.parse(localStorage.getItem('user'))?.role === 'admin';
  const isCustomer = JSON.parse(localStorage.getItem('user'))?.is_customer;

  return (
    <AppCard>
      {isLoading ? (
        <CommonSkeleton TableHeading={TableHeading} colLength={7} />
      ) : isError ? (
        <div>Error: {error.message}</div> // Handle the error
      ) : (
        <OrderTable
          orders={sortedOrders}
          isCustomer={isCustomer}
          isAdmin={isAdmin}
        />
      )}
      <Pagination
        sx={{margin: '20px'}}
        count={10}
        page={currentPage}
        onChange={handlePageChange}
        variant='outlined'
        shape='rounded'
      />
    </AppCard>
  );
};

export default QuoteList;
