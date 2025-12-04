import {useState} from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Select from '@mui/material/Select';
import {Fonts} from 'shared/constants/AppEnums';
import PropTypes from 'prop-types';
import {MenuItem} from '@mui/material';
import '../../../../global.css';

const TableHeading = ({
  isAdmin = true,
  onFilterChange = () => {},
  isSupplier = true,
}) => {
  const [filterVal, setFilterVal] = useState('all');
  const handleFilterChange = (event) => {
    setFilterVal(event.target.value);
    onFilterChange(event.target.value);
  };
  return (
    <TableRow
      sx={{
        backgroundColor: '#fafafa',
        transition: 'background-color 0.3s ease',
        '& th': {
          fontSize: 13,
          padding: 2,
          fontWeight: Fonts.BOLD,
          borderBottom: '2px solid #e0e0e0',
          '&:first-of-type': {
            pl: 5,
          },
          '&:last-of-type': {
            pr: 5,
          },
        },
        '&:hover': {
          backgroundColor: '#f0f0f0',
        },
      }}
    >
      <TableCell>Date</TableCell>
      <TableCell>RFQ ID</TableCell>
      {/* {!isSupplier && (
        <>
          <TableCell>Product</TableCell>
          <TableCell>Product Category</TableCell>
          <TableCell>Unit Target Price</TableCell>
        </>
      )} */}

      <TableCell>
        {isSupplier ? (
          <TableCell style={{borderBottom: 'none', padding: '0'}}>
            Quote Status
          </TableCell>
        ) : (
          <Select
            value={filterVal}
            onChange={handleFilterChange}
            sx={{
              minWidth: '80px',
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
              fontWeight: 'bold',

              '&:focus': {
                border: 'none',
              },
              '& .MuiSelect-select': {
                borderRadius: 0,
                padding: '0.25rem 0.5rem',
              },
            }}
          >
            <MenuItem value='all'>All</MenuItem>
            <MenuItem value='submitted'>Pending</MenuItem>
            <MenuItem value='approved'>Approved</MenuItem>
            <MenuItem value='rejected'>Rejected</MenuItem>
          </Select>
        )}
      </TableCell>
      <TableCell>Received Quote</TableCell>
      <TableCell>Shipping Address</TableCell>
      <TableCell>Expiry Date</TableCell>
      {isAdmin && <TableCell>RFQ Author</TableCell>}
      {isAdmin ? <TableCell>Action</TableCell> : null}
    </TableRow>
  );
};

TableHeading.propTypes = {
  isAdmin: PropTypes.bool.isRequired,
  isSupplier: PropTypes.bool.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default TableHeading;
