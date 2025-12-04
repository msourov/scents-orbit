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
          textAlign: 'left',
          // pl: 5,
          // pr: 5,
        },
      }}
      className='bg-gray-200'
    >
      <TableCell>Sl</TableCell>
      <TableCell>Item</TableCell>
      <TableCell>Brand</TableCell>
      <TableCell>Size</TableCell>
      <TableCell>Unit</TableCell>
      <TableCell>Gender</TableCell>
      <TableCell>Price</TableCell>
      <TableCell>Category</TableCell>
      <TableCell>Barcode</TableCell>
      <TableCell></TableCell>
    </TableRow>
  );
};

export default TableHeading;

TableHeading.propTypes = {
  isCustomer: PropTypes.bool,
};
