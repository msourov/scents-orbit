import React from 'react';
import AppFooter from '../AppLayout/components/AppFooter';
import AppErrorBoundary from '../AppErrorBoundary';
import {useAuthUser} from '../../utility/AuthHooks';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import AppContentViewWrapper from './AppContentViewWrapper';
import AppSuspense from '../AppSuspense';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useRoutes,
} from 'react-router-dom';
import generateRoutes from '../../utility/RouteGenerator';
import {
  anonymousStructure,
  authorizedStructure,
  unAuthorizedStructure,
} from '../../../pages';
import {initialUrl} from 'shared/constants/AppConst';
import {Button} from '@mui/material';
import {IoMdArrowBack} from 'react-icons/io';

const AppContentView = ({sxStyle}) => {
  const {isAuthenticated} = useAuthUser();
  const user = JSON.parse(localStorage.getItem('user')) || {};
  const role = user?.is_customer
    ? 'customer'
    : user?.is_supplier
    ? 'supplier'
    : 'admin';
  const routes = useRoutes(
    generateRoutes({
      isAuthenticated: isAuthenticated,
      userRole: role,
      unAuthorizedStructure,
      authorizedStructure,
      anonymousStructure,
    }),
  );
  const navigate = useNavigate();
  const {pathname} = useLocation();
  return (
    <AppContentViewWrapper>
      <Box
        sx={{
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          // pt: {xs: 3, md: 4, xl: 5},
          pb: {xs: 3, md: 4, xl: 5},
          px: {xs: 5, md: 7.5, xl: 10},
          ...sxStyle,
        }}
        className='app-content'
      >
        {pathname !== '/signin' &&
          pathname !== '/signIn' &&
          pathname !== '/signup' &&
          pathname !== '/dashboards/dashboard' &&
          !pathname.endsWith('error-404') && (
            <Button
              variant='outlined'
              startIcon={<IoMdArrowBack />}
              onClick={() => navigate(-1)}
              style={{width: '100px', marginBottom: '1rem'}}
            >
              Back
            </Button>
          )}

        <AppSuspense>
          <AppErrorBoundary>
            {routes}
            <Routes>
              <Route path='/' element={<Navigate to={initialUrl} />} />
            </Routes>
          </AppErrorBoundary>
        </AppSuspense>
      </Box>
      <AppFooter />
    </AppContentViewWrapper>
  );
};

export default AppContentView;

AppContentView.propTypes = {
  sxStyle: PropTypes.object,
};
