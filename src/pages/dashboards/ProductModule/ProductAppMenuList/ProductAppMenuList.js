/* eslint-disable react/prop-types */
import {useState} from 'react';
import PropTypes from 'prop-types';
import Backdrop from '@mui/material/Backdrop';
import {CiEdit} from 'react-icons/ci';
import {
  Alert,
  Box,
  Button,
  IconButton,
  Modal,
  Popover,
  Snackbar,
  Typography,
} from '@mui/material';
import EditProduct from './EditProduct';
import jwtAxios from '@crema/services/auth/jwt-auth';
import {MdDeleteOutline} from 'react-icons/md';

const ProductAppMenuList = ({data, role}) => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');
  const [popoverAnchorEl, setPopoverAnchorEl] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const popoverOpen = Boolean(popoverAnchorEl);
  const popoverId = popoverOpen ? 'simple-popover' : undefined;

  const handleProductDelete = async () => {
    try {
      const res = await jwtAxios.delete('/product-api/product-delete', {
        params: {
          product_id: data.id,
        },
      });
      if (res.data.success) {
        console.log(res.data);
        setSnackbarMessage(res.data.message);
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
      }
    } catch (error) {
      console.log(error.response.data);
      setSnackbarMessage(
        error.response?.data?.message || 'Failed to delete product',
      );
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setPopoverAnchorEl(null);
    }
  };

  const options = [
    {
      label: 'Edit Product',
      color: 'orange',
      action: () => setEditModalOpen(true),
      icon: <CiEdit style={{marginRight: '5px'}} />,
      permitted: ['admin'],
    },
    {
      label: 'Delete Product',
      color: 'red',
      action: (event) => setPopoverAnchorEl(event.currentTarget),
      icon: <MdDeleteOutline style={{marginRight: '5px'}} />,
      permitted: ['admin'],
    },
  ];

  const handleModalOpen = () => {
    console.log('editModalOpen', editModalOpen);
    setEditModalOpen((prev) => !prev);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };
  const handlePopoverClose = () => {
    setPopoverAnchorEl(null);
  };

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '70%',
    bgcolor: 'background.paper',
    // border: '2px solid #000',
    boxShadow: 24,
    // p: 4,
  };

  return (
    <>
      <div>
        {options.map(
          (option) =>
            option.permitted.includes(role) && (
              <IconButton
                key={option.label}
                style={{
                  color: option.color,
                  height: 30,
                  width: 30,
                  padding: 0,
                  marginInline: 4,
                }}
                onClick={option.action}
                size='large'
                disabled={!option.permitted.includes(role)}
              >
                {option.icon}
              </IconButton>
            ),
        )}
      </div>
      {editModalOpen && (
        <Modal
          aria-labelledby='transition-modal-title'
          aria-describedby='transition-modal-description'
          open={editModalOpen}
          onClose={handleModalOpen}
          closeAfterTransition
          slots={{backdrop: Backdrop}}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Box sx={modalStyle}>
            <div style={{paddingBlock: '2rem'}}>
              <EditProduct data={data} handleModalOpen={handleModalOpen} />
            </div>
          </Box>
        </Modal>
      )}
      <Popover
        id={popoverId}
        open={popoverOpen}
        anchorEl={popoverAnchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <Box sx={{p: 2}}>
          <Typography>Are you sure you want to delete this product?</Typography>
          <Button
            variant='contained'
            color='secondary'
            onClick={handleProductDelete}
            sx={{mt: 2, mr: 2, p: 0}}
          >
            Yes
          </Button>
          <Button
            variant='contained'
            color='primary'
            onClick={handlePopoverClose}
            sx={{mt: 2, mr: 2, p: 0}}
          >
            No
          </Button>
        </Box>
      </Popover>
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
    </>
  );
};

export default ProductAppMenuList;

ProductAppMenuList.propTypes = {
  id: PropTypes.number.isRequired,
};
