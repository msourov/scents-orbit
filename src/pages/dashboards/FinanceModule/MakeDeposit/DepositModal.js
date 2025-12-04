/* eslint-disable react/prop-types */

import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
} from '@mui/material';
import {useState} from 'react';

const DepositModal = ({onNext, onClose, selectedDepositValue}) => {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
    selectedDepositValue(e.target.value);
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
          defaultValue='top'
          value={value}
          onChange={handleChange}
          className='flex justify-center my-16 gap-6'
        >
          <FormControlLabel
            value='card'
            control={<Radio />}
            label={ModalFirstStepDebit}
            labelPlacement='start'
            className='border w-[240px] py-8 px-12 bg-blue-50 border-blue-400'
          />
          <FormControlLabel
            value='bank'
            control={<Radio />}
            label={ModalFirstStepBank}
            labelPlacement='start'
            className='border w-[240px] py-8 px-12 bg-blue-50 border-blue-400'
          />
        </RadioGroup>
      </FormControl>
      <Button
        disabled={!(value === 'bank')}
        variant='contained'
        className='float-right w-[100px]'
        onClick={onNext}
      >
        Next
      </Button>
    </div>
  );
};

export default DepositModal;

const ModalFirstStepDebit = (
  <Box className=''>
    <h1>Debit/Credit card</h1>
    <img src='/assets/wallet/credit-card.png' width={80} />
  </Box>
);
const ModalFirstStepBank = (
  <Box className=''>
    <h1>Bank Transfer/Check</h1>
    <img src='/assets/wallet/money.png' width={80} />
  </Box>
);
