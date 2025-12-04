import IconButton from '@mui/material/IconButton';
import PropTypes from 'prop-types';
import {IoMdCheckmark} from 'react-icons/io';
import {RxCross2} from 'react-icons/rx';
import {
  useAcceptKycMutation,
  useRejectKycMutation,
} from 'redux/rtkQuery/api/kycSlice';

const KYCAction = ({id}) => {
  const [acceptKyc, {isLoading: acceptLoading, error: acceptError}] =
    useAcceptKycMutation();
  const [rejectKyc, {isLoading: rejectLoading, error: rejectError}] =
    useRejectKycMutation();

  const handleAccept = async () => {
    try {
      const response = await acceptKyc(id).unwrap();
      console.log('KYC Accepted:', response);
    } catch (error) {
      console.error('Accept Error:', error);
    }
  };

  const handleReject = async () => {
    try {
      const response = await rejectKyc(id).unwrap();
      console.log('KYC Rejected:', response);
    } catch (error) {
      console.error('Reject Error:', error);
    }
  };

  const options = [
    {
      label: 'Accept',
      color: 'green',
      icon: <IoMdCheckmark style={{marginRight: '5px'}} />,
      action: handleAccept,
      disabled: acceptLoading,
    },
    {
      label: 'Reject',
      color: 'red',
      icon: <RxCross2 style={{marginRight: '5px'}} />,
      action: handleReject,
      disabled: rejectLoading,
    },
  ];

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
      <div style={{display: 'flex', gap: '10px'}}>
        {options.map((option) => (
          <IconButton
            key={option.label}
            style={{
              color: option.color,
              height: 30,
              width: 30,
              padding: 0,
              opacity: option.disabled ? 0.5 : 1,
            }}
            onClick={option.action}
            size='large'
            disabled={option.disabled}
          >
            {option.icon}
          </IconButton>
        ))}
      </div>

      {acceptError && (
        <p style={{color: 'red', fontSize: '14px', margin: 0}}>
          Accept Error: {acceptError.data?.message || 'Something went wrong'}
        </p>
      )}
      {rejectError && (
        <p style={{color: 'red', fontSize: '14px', margin: 0}}>
          Reject Error: {rejectError.data?.message || 'Something went wrong'}
        </p>
      )}
    </div>
  );
};

export default KYCAction;

KYCAction.propTypes = {
  id: PropTypes.number.isRequired,
};
