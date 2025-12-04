import {combineReducers} from 'redux';
import Settings from './Setting';
import Common from './Common';
import Dashboard from './Dashboard';
import ToDoApp from './ToDoApp';
import MailApp from './MailApp';
import ContactApp from './ContactApp';
import ScrumboardApp from './ScrumboardApp';
import Ecommerce from './Ecommerce';
import Wall from './Wall';
import UserList from './UserList';
import {QuoteApi} from 'redux/rtkQuery/api/QuoteSlice';
import {OrderApi} from 'redux/rtkQuery/api/orderSlice';
import {walletApi} from 'redux/rtkQuery/api/walletSlice';
import {userApi} from 'redux/rtkQuery/api/userSlice';
import {RFQApi} from 'redux/rtkQuery/api/rfqSlice';
import {kycApi} from 'redux/rtkQuery/api/kycSlice';
import {productApi} from 'redux/rtkQuery/api/productSlice';

const reducers = combineReducers({
  settings: Settings,
  dashboard: Dashboard,
  common: Common,
  todoApp: ToDoApp,
  mailApp: MailApp,
  userList: UserList,
  contactApp: ContactApp,
  scrumboardApp: ScrumboardApp,
  ecommerce: Ecommerce,
  wall: Wall,
  [userApi.reducerPath]: userApi.reducer,
  [kycApi.reducerPath]: kycApi.reducer,
  [productApi.reducerPath]: productApi.reducer,
  [RFQApi.reducerPath]: RFQApi.reducer,
  [QuoteApi.reducerPath]: QuoteApi.reducer,
  [OrderApi.reducerPath]: OrderApi.reducer,
  [walletApi.reducerPath]: walletApi.reducer,
});

export default reducers;
