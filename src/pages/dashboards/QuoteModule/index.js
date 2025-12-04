import AppCard from '@crema/core/AppCard';
import {Button} from '@mui/material';
import {useEffect, useState} from 'react';
import {Link as RouterLink} from 'react-router-dom';
import Pagination from '@mui/material/Pagination';
import {MdCreate} from 'react-icons/md';
import RFQTable from './RFQTable';
import TableHeading from './RFQTable/TableHeading';
import CommonSkeleton from '@crema/core/AppSkeleton/CommonSkeleton';
import {useGetAllRFQsQuery} from 'redux/rtkQuery/api/rfqSlice';

const RFQ = () => {
  const [isReviewed, setIsReviewed] = useState(false);
  const [totalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const {data: rfqs, isLoading, isError, refetch} = useGetAllRFQsQuery();

  useEffect(() => {
    refetch();
  }, []);

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
  };

  const isAdmin = JSON.parse(localStorage.getItem('user'))?.role === 'admin';
  const isSupplier = JSON.parse(localStorage.getItem('user'))?.is_supplier;

  return (
    <AppCard>
      {/* <div style={{marginTop: '30px'}}>
        <SearchBar onSearch={onSearch} />
      </div> */}
      {!isSupplier && !isAdmin && (
        <div style={{display: 'flex'}}>
          <div className='mb-6'>
            <RouterLink to={`/dashboards/rfq/make-rfq`} underline='none'>
              <Button
                variant='outlined'
                sx={{marginTop: '20px'}}
                color='primary'
              >
                <MdCreate style={{margin: '5px'}} />
                Request for quote
              </Button>
            </RouterLink>
          </div>
        </div>
      )}

      <div>
        {isLoading ? (
          <CommonSkeleton TableHeading={TableHeading} colLength={8} />
        ) : (
          <RFQTable
            rfqList={rfqs?.data}
            isSupplier={isSupplier}
            isAdmin={isAdmin}
          />
        )}
        {/* </TabContext> */}
      </div>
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

export default RFQ;
