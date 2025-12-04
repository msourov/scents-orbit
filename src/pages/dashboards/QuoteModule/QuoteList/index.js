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
import TableHeading from '../QuoteTable/TableHeading';
import QuoteTable from '../QuoteTable';
import {useGetAllQuotesQuery} from 'redux/rtkQuery/api/QuoteSlice';
import CommonSkeleton from '@crema/core/AppSkeleton/CommonSkeleton';

const QuoteList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const {
    data: allQuotes = [],
    isLoading,
    isError,
    error,
  } = useGetAllQuotesQuery();

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
  };

  const isAdmin = JSON.parse(localStorage.getItem('user'))?.role === 'admin';
  const isCustomer = JSON.parse(localStorage.getItem('user'))?.is_customer;

  return (
    <AppCard>
      {isLoading ? (
        <CommonSkeleton TableHeading={TableHeading} colLength={7} />
      ) : isError ? (
        <div>Error: {error.message}</div> // Handle the error
      ) : (
        <QuoteTable
          quoteList={allQuotes?.data}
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
