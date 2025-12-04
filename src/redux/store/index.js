import {applyMiddleware, compose, createStore} from 'redux';
import reducers from '../reducers';
import thunk from 'redux-thunk';
import {QuoteApi} from 'redux/rtkQuery/api/QuoteSlice';
import {OrderApi} from 'redux/rtkQuery/api/orderSlice';
import {walletApi} from 'redux/rtkQuery/api/walletSlice';
import {userApi} from 'redux/rtkQuery/api/userSlice';
import {RFQApi} from 'redux/rtkQuery/api/rfqSlice';
import {kycApi} from 'redux/rtkQuery/api/kycSlice';
import {productApi} from 'redux/rtkQuery/api/productSlice';

const middlewares = [
  thunk,
  userApi.middleware,
  kycApi.middleware,
  productApi.middleware,
  RFQApi.middleware,
  QuoteApi.middleware,
  OrderApi.middleware,
  walletApi.middleware,
];

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export default function configureStore(initialState) {
  const store = createStore(
    reducers,
    initialState,
    composeEnhancers(applyMiddleware(...middlewares)),
  );

  if (module.hot) {
    // Enable Webpack hot module replacement for reducers
    module.hot.accept('../reducers', () => {
      const nextRootReducer = require('../reducers').default;
      store.replaceReducer(nextRootReducer);
    });
  }

  return store;
}
