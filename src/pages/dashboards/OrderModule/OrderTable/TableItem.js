import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import {useNavigate} from 'react-router-dom';

const TableItem = ({data, index}) => {
  const calculateOrderPrice = (data) => {
    return data.reduce((acc, cur) => acc + parseFloat(cur.unit_price), 0);
  };
  const navigate = useNavigate();
  return (
    <TableRow
      key={data.id}
      onClick={() => navigate(`/dashboard/order-details/${data?.order_id}`)}
      sx={{
        cursor: 'pointer',
        '&:hover': {
          backgroundColor: '#f5f5f5',
        },
        '& .tableCell': {
          fontSize: 13,
          padding: 2,
          whiteSpace: 'nowrap',
          '&:first-of-type': {
            pl: 5,
          },
          '&:last-of-type': {
            pr: 0,
          },
        },
      }}
      className='item-hover'
    >
      <TableCell align='left' className='tableCell'>
        {index + 1}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {new Date(data.created_at).toLocaleDateString()}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data.order_id}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data.status}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.created_at
          ? new Date(data?.created_at).toLocaleDateString()
          : 'N/A'}
      </TableCell>
      <TableCell>{data?.items.length}</TableCell>
      <TableCell align='left' className='tableCell'>
        {calculateOrderPrice(data?.items)}
      </TableCell>
    </TableRow>
  );
};

export default TableItem;

TableItem.propTypes = {
  index: PropTypes.number,
  data: PropTypes.object.isRequired,
};
