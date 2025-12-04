import React from 'react';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import PropTypes from 'prop-types';
import TableHeading from './TableHeading';
import AppTableContainer from '@crema/core/AppTableContainer';
import TableItem from './TableItem';

const OrderTable = ({orders}) => {
  console.log(orders);
  return (
    <AppTableContainer>
      <Table className='table'>
        <TableHead>
          <TableHeading />
        </TableHead>
        <TableBody>
          {orders?.map((data, index) => (
            <TableItem data={data} index={index} key={data.id} />
          ))}
        </TableBody>
      </Table>
    </AppTableContainer>
  );
};

export default OrderTable;

OrderTable.defaultProps = {
  customerList: [],
  orders: [],
};

OrderTable.propTypes = {
  customerList: PropTypes.array,
  orders: PropTypes.array,
};
