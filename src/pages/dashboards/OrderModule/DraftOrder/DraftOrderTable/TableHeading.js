import React from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import {Fonts} from 'shared/constants/AppEnums';
import PropTypes from 'prop-types';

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
            // pr: 5,
          },
        },
      }}
    >
      <TableCell>Item Name</TableCell>
      <TableCell>Brand Name</TableCell>
      <TableCell>Size</TableCell>
      <TableCell>Unit</TableCell>
      <TableCell>Gender</TableCell>
      <TableCell>Market Average Price</TableCell>
      <TableCell>Category</TableCell>
      <TableCell>Barcode</TableCell>
    </TableRow>
  );
};

export default TableHeading;

TableHeading.propTypes = {
  isCustomer: PropTypes.bool,
};
