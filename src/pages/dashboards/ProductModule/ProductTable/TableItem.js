import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import PropTypes from 'prop-types';
import ProductAppMenuList from '../ProductAppMenuList/ProductAppMenuList';
import {Button, Checkbox} from '@mui/material';
import {useNavigate} from 'react-router-dom';

const TableItem = ({
  data,
  currentPage,
  index,
  isCustomer,
  productList,
  selectedProducts,
  setSelectedProducts,
}) => {
  const user = JSON.parse(localStorage.getItem('user'));
  const isAdmin = user?.role === 'admin';
  const supplier = user?.is_supplier;
  const navigate = useNavigate();

  const handleRowClick = () => {
    if (!isCustomer) {
      navigate(`/dashboard/product-details/${data?.id}`);
    }
  };

  const handleMenuClick = (e) => {
    e.stopPropagation();
  };

  const handleSelectProduct = (event, id) => {
    const isDraft = productList.find((p) => p.id === id)?.isDraft;
    if (isDraft) return;

    setSelectedProducts((prev) => {
      if (event.target.checked) {
        return [...prev, {product_id: id, quantity: 0}];
      }
      return prev.filter((product) => product.product_id !== id);
    });
  };

  return (
    <>
      <TableRow
        key={data.id}
        onClick={handleRowClick}
        sx={{
          cursor: !isCustomer ? 'pointer' : 'default',
          '&:hover': {
            backgroundColor: !isCustomer ? '#f5f5f5' : 'transparent',
          },
          '& .tableCell': {
            fontSize: 13,
            padding: 2,
            textAlign: 'left',
            // pl: 5,
            // pr: 5, // Consistent padding
          },
        }}
        className='item-hover'
      >
        <TableCell align='left' className='tableCell'>
          <p>{(currentPage - 1) * 10 + index + 1}</p>
        </TableCell>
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
        {isCustomer ? (
          <TableCell>
            <Checkbox
              checked={selectedProducts.some((p) => p.product_id === data.id)}
              onChange={(event) => handleSelectProduct(event, data.id)}
              disabled={data.isDraft}
            />
            {/* <Button
              variant='contained'
              size='small'
              onClick={(event) => handleSaveDraft(event, data.id)}
              disabled={data.isDraft}
            >
              {data.isDraft ? 'Draft Saved' : 'Save as draft'}
            </Button> */}
          </TableCell>
        ) : (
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
              <ProductAppMenuList
                data={data}
                role={isAdmin ? 'admin' : 'supplier'}
              />
            </Button>
          </TableCell>
        )}
      </TableRow>
    </>
  );
};

export default TableItem;

TableItem.propTypes = {
  data: PropTypes.object.isRequired,
  currentPage: PropTypes.number,
  index: PropTypes.number,
  isCustomer: PropTypes.bool,
  onDraftSaved: PropTypes.func.isRequired,
  productList: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      isDraft: PropTypes.bool,
    }),
  ).isRequired,
  selectedProducts: PropTypes.arrayOf(
    PropTypes.shape({
      product_id: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
    }),
  ).isRequired,
  setSelectedProducts: PropTypes.func.isRequired,
};
