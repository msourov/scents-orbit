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
            pr: 5,
          },
        },
      }}
    >
      <TableCell>Name</TableCell>
      <TableCell>Email</TableCell>
      <TableCell>Phone</TableCell>
      <TableCell>Role</TableCell>
      <TableCell>Company Name</TableCell>
      <TableCell>Bank Name</TableCell>
      <TableCell>Shipping Address</TableCell>
      <TableCell>Status</TableCell>
      <TableCell>Action</TableCell>
    </TableRow>
  );
};

export default TableHeading;
