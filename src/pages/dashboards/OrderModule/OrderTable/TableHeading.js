import React from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import {Fonts} from 'shared/constants/AppEnums';

const TableHeading = () => {
  return (
    <TableRow
      sx={{
        '& th': {
          fontSize: 13,
          padding: 2,
          fontWeight: Fonts.BOLD,
          '&:first-of-type': {
            pl: 5,
          },
          '&:last-of-type': {
            pr: 0,
          },
        },
      }}
    >
      <TableCell>SL</TableCell>
      <TableCell>Date</TableCell>
      <TableCell>Order ID</TableCell>
      <TableCell>Status</TableCell>
      <TableCell>Created At</TableCell>
      <TableCell>Total Items</TableCell>
      <TableCell>Total Price</TableCell>
    </TableRow>
  );
};

export default TableHeading;
