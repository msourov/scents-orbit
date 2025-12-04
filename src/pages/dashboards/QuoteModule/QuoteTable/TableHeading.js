import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import '../../../../global.css';
import {Fonts} from 'shared/constants/AppEnums';

const TableHeading = ({isAdmin, isCustomer}) => {
  return (
    <TableRow
      sx={{
        '& th': {
          fontSize: 13,
          // padding: 2,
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
      <TableCell>Serial</TableCell>
      <TableCell>Quote ID</TableCell>
      <TableCell>RFQ ID</TableCell>
      <TableCell>Quote Status</TableCell>
      <TableCell>Number of Products</TableCell>
      <TableCell>Customer Reviewed</TableCell>
      {/* <TableCell>Address</TableCell> */}
      {isCustomer ? <TableCell>Action</TableCell> : null}
    </TableRow>
    // <TableRow>
    //   <TableCell
    //     colSpan={1}
    //     sx={{display: 'flex', justifyContent: 'space-around'}}
    //   >
    //     <Box sx={{flex: 1, textAlign: 'center'}}>Serial</Box>
    //     <Box sx={{flex: 1, textAlign: 'center'}}>RFQ ID</Box>
    //     <Box sx={{flex: 1, textAlign: 'center'}}>Received Quote</Box>
    //     <Box sx={{flex: 1, textAlign: 'center'}}>Customer Reviewed</Box>
    //     {(isAdmin || isCustomer) && (
    //       <Box sx={{flex: 1, textAlign: 'center'}}>Action</Box>
    //     )}
    //   </TableCell>
    // </TableRow>
  );
};

TableHeading.propTypes = {
  isAdmin: PropTypes.bool.isRequired,
  isCustomer: PropTypes.bool.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default TableHeading;
