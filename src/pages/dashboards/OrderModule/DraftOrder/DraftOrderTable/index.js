import React, {useState} from 'react';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import PropTypes from 'prop-types';
import TableHeading from './TableHeading';
import AppTableContainer from '@crema/core/AppTableContainer';
import {
  TableCell,
  TableRow,
  Box,
  Button,
  Snackbar,
  Alert,
  Modal,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import TableItem from './TableItem';
import jwtAxios from '@crema/services/auth/jwt-auth';

const DraftOrderTable = ({draftOrderList, onDraftsUpdated}) => {
  const isCustomer = JSON.parse(localStorage.getItem('user'))?.is_customer;
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');

  // Form states for RFQ details
  const [expiresOn, setExpiresOn] = useState('');
  const [shippingCountry, setShippingCountry] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');

  // Handle form submission to create RFQ
  const handleAddToRFQ = async () => {
    const productList = draftOrderList.map((item) => ({
      product_name: item.product.item_name,
      category: item.product.category.id,
      is_set_unit_price: true,
      unit_target_price: parseFloat(item.product.market_avg_price),
      product_quantity: item.quantity,
      product_image_url: item.product.product_image_url,
      existed_product_id: item.product.id,
    }));

    const rfqData = {
      expires_on: expiresOn,
      shipping_country: shippingCountry,
      shipping_city: shippingCity,
      additional_details: additionalDetails,
      product_list: productList,
    };

    try {
      const res = await jwtAxios.post('/quote-api/rfq/', rfqData);
      if (res.data.success) {
        setSnackbarMessage(res.data.message);
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
        setModalOpen(false);

        // Delete drafts after successful RFQ submission
        handleDeleteDrafts();
      }
    } catch (error) {
      setSnackbarMessage(
        error.response?.data?.message || 'Failed to add items to RFQ',
      );
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  // Handle deleting all drafts with confirmation
  const handleDeleteDrafts = async () => {
    setDeleteDialogOpen(false); // Close the confirmation dialog
    try {
      const res = await jwtAxios.delete('/order-api/draft-delete/');
      console.log(res);
      setSnackbarMessage(res.data.message);
      setSnackbarSeverity('success');
      setSnackbarOpen(true);

      // Trigger a callback to refresh the draft list in the parent component
      if (onDraftsUpdated) onDraftsUpdated();
    } catch (error) {
      setSnackbarMessage(
        error.response?.data?.message || 'Failed to delete drafts',
      );
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <AppTableContainer>
      <Table className='table'>
        <TableHead>
          <TableHeading isCustomer={isCustomer} />
        </TableHead>
        <TableBody>
          {draftOrderList.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} align='center'>
                No data
              </TableCell>
            </TableRow>
          ) : (
            draftOrderList.map((data) => (
              <TableItem
                data={data}
                key={data.customerId}
                isCustomer={isCustomer}
              />
            ))
          )}
        </TableBody>
      </Table>

      {/* Add "Add drafts to RFQ" and "Delete drafts" buttons */}
      {isCustomer && draftOrderList.length > 0 && (
        <Box sx={{display: 'flex', justifyContent: 'flex-end', mt: 6, gap: 2}}>
          <Button
            variant='outlined'
            color='error'
            onClick={() => setDeleteDialogOpen(true)}
          >
            Delete drafts
          </Button>
          <Button variant='contained' onClick={() => setModalOpen(true)}>
            Add drafts to RFQ
          </Button>
        </Box>
      )}

      {/* RFQ Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        aria-labelledby='rfq-modal-title'
        aria-describedby='rfq-modal-description'
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 1,
          }}
        >
          <TextField
            label='Expires On'
            type='date'
            InputLabelProps={{shrink: true}}
            fullWidth
            value={expiresOn}
            onChange={(e) => setExpiresOn(e.target.value)}
            sx={{mb: 2}}
          />
          <TextField
            label='Shipping Country'
            fullWidth
            value={shippingCountry}
            onChange={(e) => setShippingCountry(e.target.value)}
            sx={{mb: 2}}
          />
          <TextField
            label='Shipping City'
            fullWidth
            value={shippingCity}
            onChange={(e) => setShippingCity(e.target.value)}
            sx={{mb: 2}}
          />
          <TextField
            label='Additional Details'
            multiline
            rows={3}
            fullWidth
            value={additionalDetails}
            onChange={(e) => setAdditionalDetails(e.target.value)}
            sx={{mb: 2}}
          />
          <Box sx={{display: 'flex', justifyContent: 'flex-end', gap: 2}}>
            <Button variant='outlined' onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant='contained' onClick={handleAddToRFQ}>
              Submit
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        aria-labelledby='delete-dialog-title'
        aria-describedby='delete-dialog-description'
      >
        <DialogTitle id='delete-dialog-title'>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText id='delete-dialog-description'>
            Are you sure you want to delete all drafts? This action cannot be
            undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)} color='primary'>
            Cancel
          </Button>
          <Button
            onClick={handleDeleteDrafts}
            color='error'
            variant='contained'
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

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

export default DraftOrderTable;

DraftOrderTable.defaultProps = {
  draftOrderList: [],
  onDraftsUpdated: null,
};

DraftOrderTable.propTypes = {
  draftOrderList: PropTypes.array,
  onDraftsUpdated: PropTypes.func,
};
