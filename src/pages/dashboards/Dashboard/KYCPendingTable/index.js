import React from 'react';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import PropTypes from 'prop-types';
import TableHeading from './TableHeading';
import TableItem from './TableItem';
import AppTableContainer from '@crema/core/AppTableContainer';
import {TableCell, TableRow} from '@mui/material';

const KYCPendingTable = ({pendingReviewData, loading}) => {
  return (
    <AppTableContainer>
      <Table className='table'>
        <TableHead>
          <TableHeading />
        </TableHead>
        <TableBody>
          {loading ? (
            // Display a number of skeleton rows when loading
            Array.from(new Array(5)).map((_, index) => (
              <TableItem key={index} loading={loading} />
            ))
          ) : pendingReviewData?.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} align='center'>
                No data
              </TableCell>
            </TableRow>
          ) : (
            pendingReviewData?.map((data) => (
              <TableItem data={data} key={data.customerId} />
            ))
          )}
        </TableBody>
      </Table>
    </AppTableContainer>
  );
};

export default KYCPendingTable;

KYCPendingTable.defaultProps = {
  customerList: [],
  pendingReviewData: [],
  loading: false,
};

KYCPendingTable.propTypes = {
  customerList: PropTypes.array,
  pendingReviewData: PropTypes.array,
  loading: PropTypes.bool,
};
