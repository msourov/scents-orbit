import {useState} from 'react';
import IconButton from '@mui/material/IconButton';
import PropTypes from 'prop-types';
import {Alert, Snackbar} from '@mui/material';
import {FaCheck} from 'react-icons/fa';
import {RxCross2} from 'react-icons/rx';
import {
  useAcceptRFQMutation,
  useRejectRFQMutation,
} from 'redux/rtkQuery/api/rfqSlice';

const RFQActions = ({id, role, isReviewed}) => {
  const [acceptRFQ, {isLoading: isAccepting}] = useAcceptRFQMutation();
  const [rejectRFQ, {isLoading: isRejecting}] = useRejectRFQMutation();

  const handleAccept = async () => {
    try {
      const response = await acceptRFQ(id).unwrap();
      console.log(response);
      showSnackbar('success', response?.message);
    } catch (error) {
      console.error(error.response);
      setSnackbarMessage(error.response.data.message);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };

  const handleReject = async () => {
    try {
      const response = await rejectRFQ(id).unwrap();
      console.log(response);
      showSnackbar('success', response?.message);
    } catch (error) {
      console.error(error.response);
      setSnackbarMessage(error.response.data.message);
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    }
  };
  console.log(isReviewed);

  const options = [
    {
      label: 'Accept',
      color: 'green',
      action: () => handleAccept(),
      icon: <FaCheck size='20' fontWeight={400} />,
    },
    {
      label: 'Reject',
      color: 'red',
      action: () => handleReject(),
      icon: <RxCross2 size='22' />,
    },
  ];

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('');

  const showSnackbar = (severity, message) => {
    setSnackbarSeverity(severity);
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  return (
    <>
      {(role === 'admin' || role === 'supplier') &&
        options.map((option) => (
          <IconButton
            key={option.label}
            style={{
              // color: option.color,
              height: 30,
              width: 30,
              padding: 0,
              marginInline: 4,
            }}
            onClick={(event) => {
              event.stopPropagation();
              option.action();
            }}
            size='large'
            disabled={isReviewed}
            className={`${
              isReviewed ? 'text-gray-400}' : `text-${option.color}-500`
            }`}
          >
            {option.icon}
          </IconButton>
        ))}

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

export default RFQActions;

RFQActions.propTypes = {
  id: PropTypes.number.isRequired,
  role: PropTypes.string.isRequired,
  disabled: PropTypes.bool.isRequired,
  isReviewed: PropTypes.bool.isRequired,
};
