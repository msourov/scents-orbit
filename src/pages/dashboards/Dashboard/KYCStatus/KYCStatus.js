import {useEffect, useState} from 'react';
import {Backdrop, Box, Button, Fade, Modal, Typography} from '@mui/material';
import AppCard from '@crema/core/AppCard';
import {MdDownloadDone, MdOutlinePending} from 'react-icons/md';
import sendRequest from '../../../common/common';
import KYCForm from '../KycForm/KycForm';
import jwtAxios from '@crema/services/auth/jwt-auth';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 10,
  width: '70vw',
};

const KYCStatus = () => {
  const [emailKycEligibility, setEmailKycEligibility] = useState(false);
  const [kycStat, setKycStat] = useState('');
  const [openKycModal, setOpenKycModal] = useState(false);

  useEffect(() => {
    fetchEligibleKycStatus();
    fetchKycStatus();
  }, [openKycModal]);

  const fetchKycStatus = async () => {
    try {
      const response = await jwtAxios.get('/user-api/user-kyc/');
      setKycStat(
        response.data.kyc_data.is_accepted
          ? 'Accepted'
          : response.data.kyc_data.is_archived
          ? 'Rejected'
          : response.data.kyc_data.is_submitted
          ? 'Submitted'
          : 'Reviewed',
      );
      console.log(response.data.kyc_data);
    } catch (error) {
      console.error(error);
    }
  };
  const fetchEligibleKycStatus = async () => {
    try {
      const response = await sendRequest(
        'get',
        `${process.env.REACT_APP_BASE_URL}/user-api/eligible-kyc/`,
      );
      console.log(response);
      if (response?.status == 200) {
        setEmailKycEligibility(response?.eligibility);
      } else if (response.status == 401) {
        localStorage.clear();
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      console.error('Error fetching eligible KYC status:', error.response);
      if (error.response.status === 401) {
        localStorage.clear();
      }
      throw error;
    }
  };

  const handleKycModal = () => {
    setOpenKycModal((prev) => !prev);
  };
  return (
    <AppCard>
      <Typography variant='subtitle1'>
        KYC Status:{' '}
        {emailKycEligibility ? (
          <span>
            <MdOutlinePending /> Not Submitted
            <Button
              variant='contained'
              style={{marginLeft: '1rem'}}
              onClick={() => setOpenKycModal(true)}
            >
              Submit KYC
            </Button>
          </span>
        ) : (
          <span style={{fontWeight: 800}}>
            <MdDownloadDone /> {kycStat}
          </span>
        )}
      </Typography>
      {openKycModal && (
        <Modal
          aria-labelledby='transition-modal-title'
          aria-describedby='transition-modal-description'
          open={openKycModal}
          onClose={() => setOpenKycModal(false)}
          closeAfterTransition
          slots={{backdrop: Backdrop}}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
          sx={{
            '& .MuiModal-paper': {
              border: 'none', // Remove border
              boxShadow: 'none', // Optionally remove shadow if needed
            },
          }}
        >
          <Fade in={open}>
            <Box sx={style}>
              <KYCForm handleKYCModal={handleKycModal} />
            </Box>
          </Fade>
        </Modal>
      )}
    </AppCard>
  );
};

export default KYCStatus;
