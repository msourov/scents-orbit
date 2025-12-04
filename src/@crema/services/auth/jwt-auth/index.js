import axios from 'axios';

// function getCSRFToken() {
//   const name = 'csrftoken';
//   const cookies = document.cookie.split(';');
//   for (let cookie of cookies) {
//     const cookieTrimmed = cookie.trim();
//     if (cookieTrimmed.startsWith(`${name}=`)) {
//       return cookieTrimmed.substring(name.length + 1);
//     }
//   }
//   return null;
// }

const jwtAxios = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL, //YOUR_API_URL HERE
  headers: {
    'Content-Type': 'application/json',
  },
  // withCredentials: true,
});

// jwtAxios.interceptors.request.use(
//   (config) => {
//     const csrfToken = getCSRFToken();
//     if (csrfToken) {
//       config.headers['X-CSRFToken'] = csrfToken;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   },
// );

jwtAxios.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.data.msg === 'Token is not valid') {
      console.log('Need to logout user');
      // store.dispatch({type: LOGOUT});
    }
    return Promise.reject(err);
  },
);
export const setAuthToken = (token) => {
  if (token) {
    jwtAxios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
    localStorage.setItem('token', token);
  } else {
    delete jwtAxios.defaults.headers.common['Authorization'];
    localStorage.removeItem('token');
  }
};

export default jwtAxios;
