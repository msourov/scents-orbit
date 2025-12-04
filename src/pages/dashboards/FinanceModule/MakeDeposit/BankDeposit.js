import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from '@mui/material';
import {useState} from 'react';

// eslint-disable-next-line react/prop-types
const BankDeposit = ({onNext, onPrev, onClose, selectedBankValue}) => {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
    selectedBankValue(e.target.value);
  };

  return (
    <div className=''>
      <h1 className='text-xl text-center text-blue-400 bg-blue-50 border py-2'>
        Select a deposit option
      </h1>
      <FormControl className='w-full'>
        <RadioGroup
          row
          aria-labelledby='demo-form-control-label-placement'
          name='position'
          defaultValue=''
          value={value}
          onChange={handleChange}
          className='flex justify-center my-16 gap-6'
        >
          <FormControlLabel
            value='newDeposit'
            control={<Radio />}
            label={ModalSecondStepNew}
            labelPlacement='start'
            className='border w-[240px] py-8 px-12 bg-blue-50 border-blue-400'
          />
          <FormControlLabel
            value='depositSlip'
            control={<Radio />}
            label={ModalSecondStepExisting}
            labelPlacement='start'
            className='border w-[240px] py-8 px-12 bg-blue-50 border-blue-400'
          />
        </RadioGroup>
      </FormControl>
      <Box className='float-right space-x-4'>
        <Button variant='outlined' className='w-[100px]' onClick={onPrev}>
          Previous
        </Button>
        <Button
          disabled={value !== 'depositSlip'}
          variant='contained'
          className='w-[100px]'
          onClick={onNext}
        >
          Next
        </Button>
      </Box>

      {/* <Modal
        open={openThirdStep}
        onClose={handleThirdStepClose}
        aria-labelledby='parent-modal-title'
        aria-describedby='parent-modal-description'
      >
        <Box sx={{...style}} className='w-[80%] lg:w-[50%] xl:w-[40%]'>
          <UploadReceipt handleToggleThirdStep={handleToggleThirdStep} />
        </Box>
      </Modal> */}
    </div>
  );
};

export default BankDeposit;

const ModalSecondStepNew = (
  <Box className=''>
    <h1>Make a new deposit</h1>
    <img src='/assets/wallet/content-writing.png' width={80} />
  </Box>
);
const ModalSecondStepExisting = (
  <Box className=''>
    <h1>Already have a deposit slip</h1>
    <img src='/assets/wallet/slip.png' width={80} />
  </Box>
);
