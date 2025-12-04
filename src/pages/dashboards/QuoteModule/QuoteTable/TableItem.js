/* eslint-disable no-unused-vars */

import React from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import QuoteActions from './QuoteActions';

const TableItem = ({data, isCustomer, index}) => {
  console.log(data);
  return (
    <TableRow
      key={data.id}
      sx={{
        '& .tableCell': {
          fontSize: 13,
          // padding: 2,
          whiteSpace: 'nowrap',
          '&:first-of-type': {
            pl: 5,
          },
          '&:last-of-type': {
            pr: 5,
          },
        },
      }}
      className='item-hover'
    >
      <TableCell align='left' className='tableCell'>
        {index + 1}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.Quote_id ? data?.Quote_id : 'N/A'}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.rfq?.RFQ_id ? data?.rfq?.RFQ_id : 'N/A'}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.rfq?.received_quote ? data?.rfq?.received_quote : 'N/A'}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.rfq?.product_list ? data?.rfq?.product_list.length : 0}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.is_review_customer ? 'yes' : 'No'}
      </TableCell>
      {isCustomer && (
        <TableCell>
          <QuoteActions id={data?.rfq?.RFQ_id} />
        </TableCell>
      )}

      {/* ) : null} */}
    </TableRow>
  );
};

export default TableItem;

TableItem.propTypes = {
  data: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  isAdmin: PropTypes.bool.isRequired,
  isCustomer: PropTypes.bool.isRequired,
  nested: PropTypes.bool.isRequired,
};
