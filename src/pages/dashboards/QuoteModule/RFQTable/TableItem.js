import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import RFQActions from './RFQActions';
import {useNavigate} from 'react-router-dom';
import moment from 'moment';

const TableItem = ({data, isAdmin, isSupplier}) => {
  const navigate = useNavigate();

  return (
    <TableRow
      key={data.id}
      onClick={() =>
        data?.quote_status !== 'pending' &&
        navigate(`/dashboard/rfq-details/${data.RFQ_id}`)
      }
      sx={{
        cursor: 'pointer',
        transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
        borderBottom: '1px solid #e0e0e0',
        '&:hover': {
          backgroundColor: '#f5f5f5',
          boxShadow: '0px 4px 8px rgba(0,0,0,0.15)',
          borderRadius: 1,
        },
        '& .tableCell': {
          fontSize: 13,
          padding: '16px 8px',
          whiteSpace: 'nowrap',
          width: 'auto',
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
      <TableCell align='left' className='tableCell' sx={{width: 'auto'}}>
        {moment(data?.created_at).format('MMM D, YYYY h:mm A')}
      </TableCell>
      <TableCell align='left' className='tableCell' sx={{width: 'auto'}}>
        {data?.RFQ_id ? data?.RFQ_id : 'N/A'}
      </TableCell>
      {/* {!isSupplier && (
        <>
          <TableCell align='left' className='tableCell'>
            {data?.product_name ? data?.product_name : 'N/A'}
          </TableCell>
          <TableCell align='left' className='tableCell'>
            {data?.category ? data?.category : 'N/A'}
          </TableCell>
          <TableCell align='left' className='tableCell'>
            {data?.unit_target_price ? data?.unit_target_price : 'N/A'}
          </TableCell>
        </>
      )} */}

      <TableCell align='left' className='tableCell'>
        {data?.quote_status ? data?.quote_status : 'N/A'}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.received_quote}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.shipping_city || data?.shipping_country
          ? data?.shipping_city + ', ' + data?.shipping_country
          : 'N/A'}
      </TableCell>
      <TableCell align='left' className='tableCell'>
        {data?.expires_on
          ? new Date(data?.expires_on).toLocaleDateString()
          : 'N/A'}
      </TableCell>
      {isAdmin && (
        <TableCell align='left' className='tableCell'>
          {data?.RFQ_author ? data?.RFQ_author?.email : 'N/A'}
        </TableCell>
      )}
      {/* {isAdmin || isSupplier ? ( */}
      {isAdmin && (
        <TableCell onClick={(event) => event.stopPropagation()}>
          <RFQActions
            id={data?.RFQ_id}
            role={isAdmin ? 'admin' : isSupplier ? 'supplier' : 'customer'}
            isReviewed={
              data?.quote_status === 'approved' ||
              data?.quote_status === 'rejected'
            }
          />
        </TableCell>
      )}
    </TableRow>
    // </div>
  );
};

export default TableItem;

TableItem.propTypes = {
  data: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  isAdmin: PropTypes.bool.isRequired,
  isSupplier: PropTypes.bool.isRequired,
  isReviewed: PropTypes.bool.isRequired,
};
