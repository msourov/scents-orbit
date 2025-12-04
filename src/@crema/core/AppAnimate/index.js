import PropTypes from 'prop-types';
import React, {memo} from 'react';
import {motion} from 'framer-motion'; // import framer-motion

const AppAnimate = (props) => {
  const children = React.cloneElement(props.children, {
    style: {
      ...props.children.style,
      visibility: 'hidden',
    },
  });

  // Replace VelocityComponent with motion.div or any other motion component from framer-motion
  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      transition={{duration: 0.4, delay: 0.1}}
      style={props.style}
    >
      {children}
    </motion.div>
  );
};

AppAnimate.propTypes = {
  children: PropTypes.element.isRequired,
  style: PropTypes.object,
};

AppAnimate.defaultProps = {
  animation: 'fadeIn', // Update to match your new animation choice
  runOnMount: true,
  visibility: 'visible',
  duration: 400,
  delay: 100,
};

export default memo(AppAnimate);
