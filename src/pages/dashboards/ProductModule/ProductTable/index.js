import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import PropTypes from 'prop-types';
import TableHeading from './TableHeading';
import TableItem from './TableItem';
import AppTableContainer from '@crema/core/AppTableContainer';
import {
  TableCell,
  TableRow,
  TableContainer,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {useSaveDraftsMutation} from 'redux/rtkQuery/api/productSlice';

const ProductTable = ({productList, currentPage, isCustomer, onDraftSaved}) => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');

  const [saveDrafts, {isLoading, error}] = useSaveDraftsMutation();

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const handleSaveDraft = async () => {
    event.stopPropagation();
    try {
      const res = await saveDrafts(selectedProducts).unwrap();
      console.log(res);
      if (res.success) {
        const draftIds = selectedProducts.map((item) => item.product_id);
        onDraftSaved(draftIds);
        setSnackbarMessage(
          <span>
            {res.message}{' '}
            <Link
              to='/dashboards/draft-rfq'
              style={{color: '#1976d2', fontWeight: 'bold'}}
            >
              View Draft RFQ
            </Link>
          </span>,
        );
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.log(error.response.data);
      setSnackbarMessage(
        error.response?.data?.message || 'Failed to save draft',
      );
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setTimeout(() => {
        setSnackbarOpen(false);
      }, 5000);
    }
  };

  return (
    <AppTableContainer>
      <TableContainer className='border'>
        <Table className='table'>
          <TableHead>
            <TableHeading />
          </TableHead>
          <TableBody>
            {productList.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={10}
                  align='center'
                  sx={{py: 3, fontWeight: 'bold'}}
                >
                  No products found
                </TableCell>
              </TableRow>
            ) : (
              productList.map((data, index) => (
                <TableItem
                  currentPage={currentPage}
                  productList={productList}
                  data={data}
                  index={index}
                  key={data?.id || index}
                  isCustomer={isCustomer}
                  setSelectedProducts={setSelectedProducts}
                  selectedProducts={selectedProducts}
                  onDraftSaved={onDraftSaved}
                />
              ))
            )}
          </TableBody>
        </Table>
        <div className='flex items-end justify-end p-5 w-full'>
          <Button
            variant='contained'
            size='small'
            onClick={handleSaveDraft}
            disabled={selectedProducts.length === 0 || isLoading}
          >
            Save Draft
          </Button>
        </div>
      </TableContainer>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
      >
        <Alert severity={snackbarSeverity} onClose={handleSnackbarClose}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </AppTableContainer>
  );
};

export default ProductTable;

ProductTable.defaultProps = {
  productList: [],
};

ProductTable.propTypes = {
  productList: PropTypes.array,
  currentPage: PropTypes.number,
  isCustomer: PropTypes.boolean,
  onDraftSaved: PropTypes.func.isRequired,
};
