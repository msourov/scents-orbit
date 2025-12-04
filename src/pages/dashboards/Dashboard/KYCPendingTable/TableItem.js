import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import {Fonts} from 'shared/constants/AppEnums';
import Skeleton from '@mui/material/Skeleton';
import ActiveStatus from '@crema/common/ActiveStatus';
import {useNavigate} from 'react-router-dom';
import {Button} from '@mui/material';
import KYCAction from './KYCAction';

const skeleton = (
  <TableRow>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={120} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
    <TableCell>
      <Skeleton variant='text' width={100} />
    </TableCell>
  </TableRow>
);

const TableItem = ({data, loading}) => {
  const navigate = useNavigate();
  // Handle row click
  const handleRowClick = () => {
    navigate(`/dashboard/kyc-details/${data?.id}`);
  };

  // Handle menu click, prevent event propagation
  const handleMenuClick = (e) => {
    e.stopPropagation();
  };

  return (
    <>
      {loading ? (
        skeleton
      ) : (
        <TableRow
          key={data.id}
          onClick={handleRowClick}
          sx={{
            '& .tableCell': {
              fontSize: 13,
              padding: 2,
              cursor: 'pointer',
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
            {/* <Link
            component={RouterLink}
            to={`/dashboard/member-details/${data?.id}`}
            underline='none'
          > */}
            {data?.kyc_form?.user?.first_name +
              ' ' +
              data?.kyc_form?.user?.last_name}
            {/* </Link> */}
          </TableCell>
          <TableCell align='left' className='tableCell'>
            {data?.kyc_form?.user?.email}
          </TableCell>
          <TableCell align='left' className='tableCell'>
            {data?.kyc_form?.user?.phone_no}
          </TableCell>
          <TableCell align='left' className='tableCell'>
            <Box
              sx={{
                fontWeight: Fonts.MEDIUM,
              }}
            >
              {data?.kyc_form?.user?.is_supplier
                ? 'Supplier'
                : data?.kyc_form?.user?.is_customer
                ? 'Customer'
                : ''}
            </Box>
          </TableCell>
          <TableCell align='left' className='tableCell'>
            <Box
              sx={{
                fontWeight: Fonts.MEDIUM,
              }}
            >
              {data?.kyc_form?.company_details?.name}
            </Box>
          </TableCell>
          <TableCell align='left' className='tableCell'>
            {data?.kyc_form?.bank_details?.bank_name}
          </TableCell>
          <TableCell align='left' className='tableCell'>
            {`${data?.kyc_form?.shipping_address?.address_line}, ${data?.kyc_form?.shipping_address?.city}, ${data?.kyc_form?.shipping_address?.country}`}
          </TableCell>
          <TableCell align='left' className='tableCell'>
            <ActiveStatus
              status={
                data?.is_accepted
                  ? 'Accepted'
                  : data?.is_archived
                  ? 'Rejected'
                  : data?.is_submitted
                  ? 'Submitted'
                  : 'Reviewed'
              }
            />
          </TableCell>
          <TableCell>
            <Button
              onClick={handleMenuClick}
              sx={{
                padding: 0,
                minWidth: 'unset',
                background: 'transparent',
                boxShadow: 'none',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'transparent',
                },
              }}
            >
              <KYCAction id={data?.id} />
            </Button>
          </TableCell>
        </TableRow>
      )}
    </>
  );
};

export default TableItem;

TableItem.propTypes = {
  data: PropTypes.object.isRequired,
  loading: PropTypes.bool,
};

TableItem.defaultProps = {
  loading: false,
};
