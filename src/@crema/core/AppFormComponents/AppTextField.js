import React from 'react';
import PropTypes from 'prop-types';
import {useField} from 'formik';
import TextField from '@mui/material/TextField';

const AppTextField = (props) => {
  const {children, ...restProps} = props;
  const [field, meta] = useField(restProps);
  const errorText = meta.error && meta.touched ? meta.error : '';

  if (props.type === 'select') {
    return (
      <TextField
        {...restProps}
        {...field}
        helperText={errorText}
        error={!!errorText}
        select
      >
        {children}
      </TextField>
    );
  }

  return (
    <TextField
      {...restProps}
      {...field}
      helperText={errorText}
      error={!!errorText}
    />
  );
};

AppTextField.propTypes = {
  children: PropTypes.node,
  type: PropTypes.oneOf([
    'text',
    'password',
    'number',
    'email',
    'search',
    'tel',
    'url',
    'select',
  ]),
};

export default AppTextField;
