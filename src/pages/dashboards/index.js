import React from 'react';
import {RoutePermittedRole} from 'shared/constants/AppConst';
// import EditMember from './MemberModule/EditMember/EditMember';
// import RentalReport from './ProductModule/RentalReport/RentalReport';
// import PaymentVoucher from './OrderModule/PaymentVoucher/PaymentVoucher';
// import EditRoshid from './OrderModule/EditRoshid/EditRoshid';
// import AddNewIcomeType from './OrderModule/AddnewIconeType/AddnewIncomeType';
// import NewLoanAdd from './LoanModule/NewLoanAdd/NewLoanAdd';
// import NewProjectAdd from './ProjectModule/NewProjectAdd/NewProjectAdd';
// import ProjectDetails from './ProjectModule/ProjectDetails/ProjectDetails';
// import EditProject from './ProjectModule/EditProject/EditProject';
// import EditLoan from './LoanModule/EditLoan/EditLoan';
// import LoanDetails from './LoanModule/LoanDetails/LoanDetails';
// import EditPaymentVoucher from './OrderModule/EditPaymentVoucher/EditPaymentVoucher';
// import NewRentalPropertyAdd from './ProductModule/NewRentalPropertyAdd/NewRentalPropertyAdd';
// import NewPayments from './ProductModule/NewPayments/NewPayments';
import NewSingleProductAdd from './ProductModule/NewProductTypeAdd/NewSingleProductAdd';
import NewBulkProductAdd from './ProductModule/NewProductTypeAdd/NewBulkProductAdd';
import ProductDetails from './ProductModule/ProductDetails/ProductDetails';
import AddProductCategory from './ProductModule/AddProductCategory/AddProductCategory';
import RFQ from './QuoteModule';
import KYCDetails from './Dashboard/KYCDetails/KYCDetails';
import RFQDetails from './QuoteModule/RFQTable/RFQDetails';
import MakeRFQ from './QuoteModule/MakeRFQ';
import RFQDraft from './QuoteModule/RFQDraft';
import EditRfq from './QuoteModule/EditRfq';
import QuoteDetails from './QuoteModule/QuoteTable/QuoteDetails';
import QuoteList from './QuoteModule/QuoteList';
import OrderDetail from './OrderModule/OrderTable/OrderDetail';
import DraftOrder from './OrderModule/DraftOrder';
import Wallet from './FinanceModule';
import TransactionDetail from './FinanceModule/TransactionDetail';

// const HealthCare = React.lazy(() => import('./ProjectModule'));
const Dashboard = React.lazy(() => import('./Dashboard'));
const OrderModule = React.lazy(() => import('./OrderModule'));
// const CRM = React.lazy(() => import('./Company Module'));
const MemberModule = React.lazy(() => import('./MemberModule'));
const ProductModule = React.lazy(() => import('./ProductModule'));
const Academy = React.lazy(() => import('./LoanModule'));
// const NewMemberAdd = React.lazy(() =>
//   import('../dashboards/MemberModule/NewMemberAdd/NewMemberAdd'),
// );
// const NewProductAdd = React.lazy(() =>
//   import('./ProductModule/NewProductAdd/NewProductAdd'),
// );

const getUserFromLocalStorage = () => {
  const userDataString = localStorage.getItem('user');
  if (userDataString) {
    const userData = JSON.parse(userDataString);
    return userData;
  } else {
    return null;
  }
};

const getUserEmailVerifiedStatus = () => {
  const user = getUserFromLocalStorage();
  return user ? user.is_email_verified : false;
};

export const dashBoardConfigs = [
  getUserEmailVerifiedStatus() === true
    ? {
        permittedRole: [RoutePermittedRole.all],
        path: '/dashboards/loan-module',
        element: <Academy />,
      }
    : null,

  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/catalog',
    element: <ProductModule />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.customer],
    path: '/dashboards/draft-order',
    element: <DraftOrder />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/order-management',
    element: <OrderModule />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/dashboard',
    element: <Dashboard />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/profile',
    element: <MemberModule />,
    visible: getUserEmailVerifiedStatus(),
  },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/project-module',
  //   element: <HealthCare />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/profile/add-new-member',
  //   element: <NewMemberAdd />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboard/edit-member/:id',
  //   element: <EditMember />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/catalog/rental-module/add-new-rental',
  //   element: <NewProductAdd />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  {
    permittedRole: [RoutePermittedRole.admin, RoutePermittedRole.supplier],
    path: '/dashboards/catalog/add-single-product',
    element: <NewSingleProductAdd />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.admin, RoutePermittedRole.supplier],
    path: '/dashboards/catalog/add-bulk-product',
    element: <NewBulkProductAdd />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.admin, RoutePermittedRole.supplier],
    path: '/dashboards/catalog/add-product-category',
    element: <AddProductCategory />,
    visible: getUserEmailVerifiedStatus(),
  },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/catalog/add-new-rental-property',
  //   element: <NewRentalPropertyAdd />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/project-module/rental-report',
  //   element: <RentalReport />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/order-management/add-payment-voucher',
  //   element: <NewPayments />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboard/edit-payment-voucher/:roshidNoid',
  //   element: <EditRoshid />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/order-management/add-receive-voucher',
  //   element: <PaymentVoucher />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboard/edit-voucher/:id',
  //   element: <EditPaymentVoucher />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  {
    permittedRole: [RoutePermittedRole.admin],
    path: '/dashboard/kyc-details/:id',
    element: <KYCDetails />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboard/product-details/:id',
    element: <ProductDetails />,
    visible: getUserEmailVerifiedStatus(),
  },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/order-management/add-new-income-type',
  //   element: <AddNewIcomeType />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/loan-module/add-new-loan-request',
  //   element: <NewLoanAdd />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboard/edit-loan-request/:id',
  //   element: <EditLoan />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboard/loan-details/:id',
  //   element: <LoanDetails />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/rfq',
    element: <RFQ />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/quote-list',
    element: <QuoteList />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.customer, RoutePermittedRole.admin],
    path: '/dashboards/rfq/make-rfq',
    element: <MakeRFQ />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.customer],
    path: '/dashboards/draft-rfq',
    element: <RFQDraft />,
    visible: getUserEmailVerifiedStatus() && false,
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboard/rfq-details/:id',
    element: <RFQDetails />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [
      RoutePermittedRole.admin,
      RoutePermittedRole.customer,
      RoutePermittedRole.supplier,
    ],
    path: '/dashboard/edit-rfq/:id',
    element: <EditRfq />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboard/quote-details/:id',
    element: <QuoteDetails />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboard/order-details/:id',
    element: <OrderDetail />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/wallet',
    element: <Wallet />,
    visible: getUserEmailVerifiedStatus(),
  },
  {
    permittedRole: [RoutePermittedRole.all],
    path: '/dashboards/wallet/transactions/:id',
    element: <TransactionDetail />,
    visible: getUserEmailVerifiedStatus(),
  },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/project-module/add-new-project',
  //   element: <NewProjectAdd />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/project-details/:id',
  //   element: <ProjectDetails />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
  // {
  //   permittedRole: [RoutePermittedRole.user],
  //   path: '/dashboards/edit-project/:id',
  //   element: <EditProject />,
  //   visible: getUserEmailVerifiedStatus(),
  // },
];
