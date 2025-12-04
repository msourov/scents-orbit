import PropTypes from 'prop-types';
import React, {memo} from 'react';
import {AnimatePresence, motion} from 'framer-motion'; // import framer-motion

const enterAnimationDefaults = {
  animation: 'fadeIn',
  stagger: 50,
  duration: 200,
  visibility: 'visible',
  delay: 0,
};

const leaveAnimationDefaults = {
  animation: 'slideUpOut',
  duration: 200,
  visibility: 'visible',
  delay: 0,
};

function AppAnimateGroup({...props}) {
  return (
    <AnimatePresence>
      {/* Wrap children with motion.div to handle entrance and exit animations */}
      {React.Children.map(props.children, (child) => (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{
            duration: 0.2,
            delay: 0,
            staggerChildren:
              props.enter?.stagger || enterAnimationDefaults.stagger,
          }}
        >
          {child}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}

AppAnimateGroup.propTypes = {
  children: PropTypes.any,
  enter: PropTypes.any,
  leave: PropTypes.any,
};

AppAnimateGroup.defaultProps = {
  enter: enterAnimationDefaults,
  leave: leaveAnimationDefaults,
  easing: [0.4, 0.0, 0.2, 1],
  runOnMount: true,
};

export default memo(AppAnimateGroup);
