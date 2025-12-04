import React, {createContext, useContext, useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import {useDispatch} from 'react-redux';
import {
  FETCH_ERROR,
  FETCH_START,
  FETCH_SUCCESS,
} from 'shared/constants/ActionTypes';
import jwtAxios, {setAuthToken} from './index';
import {useNavigate} from 'react-router-dom';
import {walletApi} from 'redux/rtkQuery/api/walletSlice';

const JWTAuthContext = createContext();
const JWTAuthActionsContext = createContext();

export const useJWTAuth = () => useContext(JWTAuthContext);

export const useJWTAuthActions = () => useContext(JWTAuthActionsContext);
const JWTAuthAuthProvider = ({children}) => {
  // const [loading, setLoading] = useState(true);
  const [firebaseData, setJWTAuthData] = useState({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });
  // const [userData, setUserData] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const getAuthUser = () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setJWTAuthData({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        });
        return;
      }
      setAuthToken(token);
      setJWTAuthData({
        user: firebaseData,
        isLoading: false,
        isAuthenticated: true,
      });
      // jwtAxios
      //   .get('/login')
      //   .then(({data}) =>
      //     setJWTAuthData({
      //       user: data,
      //       isLoading: false,
      //       isAuthenticated: true,
      //     }),
      //   )
      //   .catch(() =>
      //     setJWTAuthData({
      //       user: undefined,
      //       isLoading: false,
      //       isAuthenticated: false,
      //     }),
      //   );
    };

    getAuthUser();
  }, [setAuthToken]);

  const signInUser = async ({email, password}) => {
    dispatch({type: FETCH_START});
    try {
      const response = await jwtAxios.post(
        '/user-api/login/',
        {
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );
      console.log(response);
      localStorage.setItem('token', response?.data?.token?.access);
      localStorage.setItem('user', JSON.stringify(response?.data.user_data));

      setAuthToken(response?.data.token.access);
      // const res = await jwtAxios.get('/login');
      console.log(response?.data);
      response?.data.token.access
        ? setJWTAuthData({
            user: response?.data?.user_data,
            isAuthenticated: true,
            isLoading: false,
          })
        : '';
      dispatch({type: FETCH_SUCCESS});
    } catch (error) {
      setJWTAuthData({
        ...firebaseData,
        isAuthenticated: false,
        isLoading: false,
      });
      console.log(error);
      dispatch({
        type: FETCH_ERROR,
        payload: error.response?.data?.message || 'Something went wrong',
      });
    }
  };

  const signUpUser = async ({
    first_name,
    last_name,
    phone_no,
    email,
    password,
    confirm_password,
    date_of_birth,
    is_customer,
    is_supplier,
  }) => {
    dispatch({type: FETCH_START});
    try {
      const res = await jwtAxios.post('/user-api/register/', {
        first_name,
        last_name,
        phone_no,
        email,
        password,
        confirm_password,
        date_of_birth,
        is_customer,
        is_supplier,
      });
      //   );
      if (res.status === 200) {
        const {access} = res.data.token;
        localStorage.setItem('access_token', access);
        localStorage.setItem('user', JSON.stringify(res.data.new_user));
        setAuthToken(access);
        // navigate(location?.state ? location.state : '/');
        res.data.token.access &&
          setJWTAuthData({
            user: res.data.new_user,
            isAuthenticated: true,
            isLoading: false,
          });
        dispatch({type: FETCH_SUCCESS});
        navigate(location?.state ? location.state : '/');
      } else {
        setJWTAuthData({
          ...firebaseData,
          isAuthenticated: false,
          isLoading: false,
        });
        dispatch({
          type: FETCH_ERROR,
          payload:
            res?.data?.message.split(':')[1].split('.')[0] ||
            'Something went wrong',
        });
      }
    } catch (error) {
      console.error(error);
      dispatch({
        type: FETCH_ERROR,
        payload:
          error.response?.data?.message.split(':')[1].split('.')[0] ||
          'Something went wrong',
      });
    }

    // localStorage.setItem('token', data.token);
    // setAuthToken(data.token);
    // const res = await jwtAxios.get('/auth');
    // setJWTAuthData({
    //   user: res.data,
    //   isAuthenticated: true,
    //   isLoading: false,
    // });
    // console.log('data, data.message', data, data.message);

    // } catch (error) {

    // try {
    //   const response = await fetch(
    //     'https://backend-app-8zoy.onrender.com/user-api/register/',
    //     {
    //       method: 'POST',
    //       headers: {
    //         'Content-Type': 'application/json',
    //       },
    //       body: JSON.stringify({
    //         first_name,
    //         last_name,
    //         phone_no,
    //         email,
    //         password,
    //         confirm_password,
    //         date_of_birth,
    //         is_customer,
    //         is_supplier,
    //       }),
    //     },
    //   );

    //   const result = await response.json();
    //   if (result.success) {
    //     console.log(result);
    //     // setUser(result.user_data)
    //     // const { access, refresh } = result.token;
    //     // localStorage.setItem('access_token', access);
    //     // localStorage.setItem('refresh_token', refresh);
    //     // localStorage.setItem('user', JSON.stringify(result.new_user));

    //     // navigate(location?.state ? location.state : '/')
    //   } else {
    //     console.log(result);
    //     // toast.error(result.message);
    //   }
    // } catch (error) {
    //   console.error('Error fetching data:', error);
    // }
  };

  const logout = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setAuthToken();
    setJWTAuthData({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    });
    dispatch(walletApi.util.resetApiState());
  };

  return (
    <JWTAuthContext.Provider
      value={{
        ...firebaseData,
      }}
    >
      <JWTAuthActionsContext.Provider
        value={{
          signUpUser,
          signInUser,
          logout,
        }}
      >
        {children}
      </JWTAuthActionsContext.Provider>
    </JWTAuthContext.Provider>
  );
};
export default JWTAuthAuthProvider;

JWTAuthAuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
