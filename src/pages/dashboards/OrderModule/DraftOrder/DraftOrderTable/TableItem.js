import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import {useNavigate} from 'react-router-dom';

const TableItem = ({data}) => {
  const navigate = useNavigate();

  const handleRowClick = () => {
    navigate(`/dashboard/product-details/${data?.id}`);
  };

  return (
    <>
      <TableRow
        key={data.id}
        onClick={handleRowClick}
        sx={{
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: '#f5f5f5',
          },
          '& .tableCell': {
            fontSize: 13,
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
          <p>{data?.item_name || 'N/A'}</p>
        </TableCell>
        <TableCell align='left' className='tableCell'>
          {data?.brand_name || 'N/A'}
        </TableCell>
        <TableCell align='left' className='tableCell'>
          {data?.size || 'N/A'}
        </TableCell>
        <TableCell align='left' className='tableCell'>
          {data?.unit || 'N/A'}
        </TableCell>
        <TableCell align='left' className='tableCell'>
          {data?.gender || 'N/A'}
        </TableCell>
        <TableCell align='left' className='tableCell'>
          {data?.market_avg_price || 'N/A'}
        </TableCell>
        <TableCell align='left' className='tableCell'>
          {data?.category?.category_name || 'N/A'}
        </TableCell>
        <TableCell align='left' className='tableCell'>
          {data?.barcode || 'N/A'}
        </TableCell>
      </TableRow>
    </>
  );
};

export default TableItem;

TableItem.propTypes = {
  data: PropTypes.object.isRequired,
  isCustomer: PropTypes.bool,
};
