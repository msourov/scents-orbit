import React from 'react';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PropTypes from 'prop-types';
import {IoMdPricetags} from 'react-icons/io';
import {useNavigate} from 'react-router-dom';

const QuoteActions = ({id}) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const commonOption = [
    {
      label: 'Place Order',
      color: 'black',
      action: () => navigate(`/dashboard/quote-details/${id}`),
    },
  ];

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton
        style={{height: 30, width: 30}}
        aria-label='more'
        onClick={handleClick}
        size='large'
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id='long-menu'
        anchorEl={anchorEl}
        keepMounted
        open={open}
        onClose={handleClose}
      >
        {commonOption.map((option) => (
          <MenuItem
            key={option.label}
            style={{color: option.color}}
            onClick={() => {
              handleClose();
              if (option.action) option.action();
            }}
          >
            {option.label === 'Place Order' ? (
              <>
                <IoMdPricetags style={{marginRight: '5px'}} />
                {option.label}
              </>
            ) : (
              option.label
            )}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default QuoteActions;

QuoteActions.propTypes = {
  id: PropTypes.number.isRequired,
};
