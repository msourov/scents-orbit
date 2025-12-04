import // FaMoneyBill,
// FaHandHoldingUsd,
'react-icons/fa';
import {AiFillDashboard} from 'react-icons/ai';
import {BsChatLeftQuoteFill} from 'react-icons/bs';
import {BsClipboardData} from 'react-icons/bs';
import {RiDashboardLine} from 'react-icons/ri';
import {GrCatalog} from 'react-icons/gr';
import {BsPeopleFill} from 'react-icons/bs';
import {MdDeliveryDining, MdSupervisorAccount} from 'react-icons/md';
import {MdManageSearch} from 'react-icons/md';
// import { FaWallet } from "react-icons/fa";
import {MdMessage} from 'react-icons/md';
import {FaWallet} from 'react-icons/fa';
// import {MdOutlineAnalytics} from 'react-icons/md';
// import {AiFillProject} from 'react-icons/ai';

const routesConfig = [
  {
    id: 'app',
    title: 'Application',
    messageId: 'Applications',
    type: 'group',
    children: [
      {
        id: 'dashboard',
        title: 'dashboard',
        messageId: 'Dashboard',
        type: 'item',
        icon: <AiFillDashboard />,
        url: '/dashboards/dashboard',
        accessibleTo: ['all'],
      },
      {
        id: 'profile',
        title: 'profile',
        messageId: 'Profile',
        type: 'item',
        icon: <BsPeopleFill />,
        url: '/dashboards/profile',
        accessibleTo: ['all'],
      },
      {
        id: 'catalog',
        title: 'catalog',
        messageId: 'Catalog',
        type: 'collapse',
        icon: <GrCatalog />,
        accessibleTo: ['all'],
        children: [
          {
            id: 'our_price_list',
            title: 'our_price_list',
            messageId: 'Our Price List',
            type: 'item',
            url: '/dashboards/price-list',
            accessibleTo: ['admin', 'supplier'],
          },
          {
            id: 'market_catalog',
            title: 'market_catalog',
            messageId: 'Market Catalog',
            type: 'item',
            url: '/dashboards/catalog',
            accessibleTo: ['all'],
          },
        ],
      },
      {
        id: 'accounts',
        title: 'accounts',
        messageId: 'Accounts',
        type: 'collapse',
        icon: <MdSupervisorAccount />,
        accessibleTo: ['admin'],
        children: [
          {
            id: 'customers',
            title: 'customers',
            messageId: 'Customers',
            type: 'item',
            url: '/dashboards/customers',
            accessibleTo: ['admin'],
          },
          {
            id: 'suppliers',
            title: 'suppliers',
            messageId: 'Suppliers',
            type: 'item',
            url: '/dashboards/suppliers',
            accessibleTo: ['admin'],
          },
        ],
      },
      {
        id: 'quote',
        title: 'quote',
        messageId: 'Quote',
        type: 'collapse',
        icon: <BsChatLeftQuoteFill />,
        accessibleTo: ['all'],
        children: [
          {
            id: 'draft_quote',
            title: 'draft_quote',
            messageId: 'Draft RFQ',
            type: 'item',
            url: '/dashboards/draft-rfq',
            accessibleTo: ['customer'],
          },
          {
            id: 'rfq',
            title: 'rfq',
            messageId: 'RFQ (Request for Quote)',
            type: 'item',
            url: '/dashboards/rfq',
            accessibleTo: ['all'],
          },
          {
            id: 'Quote List',
            title: 'quote_list',
            messageId: 'Quote List',
            type: 'item',
            url: '/dashboards/quote-list',
            accessibleTo: ['supplier'],
          },
        ],
      },
      {
        id: 'order_Management',
        title: 'order_Management',
        messageId: 'Order Management',
        type: 'collapse',
        icon: <MdManageSearch />,
        accessibleTo: ['all'],
        children: [
          {
            id: 'draft_order',
            title: 'draft_order',
            messageId: 'Draft Order',
            type: 'item',
            url: '/dashboards/draft-order',
            accessibleTo: ['customer'],
          },
          {
            id: 'my_orders',
            title: 'my_orders',
            messageId: 'My Order List',
            type: 'item',
            url: '/dashboards/order-management',
            accessibleTo: ['customer', 'supplier', 'admin'],
          },
          // {
          //   id: 'market_order',
          //   title: 'market_order',
          //   messageId: 'Market Order',
          //   type: 'item',
          //   url: '/dashboards/order-management',
          // },
        ],
      },
      {
        id: 'delivery',
        title: 'delivery',
        messageId: 'Delivery',
        type: 'item',
        icon: <MdDeliveryDining />,
        url: '/dashboards/widgets',
        accessibleTo: ['all'],
      },
      {
        id: 'wallet',
        title: 'wallet',
        messageId: 'Wallet',
        type: 'item',
        icon: <FaWallet />,
        url: '/dashboards/wallet',
      },
      {
        id: 'reports',
        title: 'reports',
        messageId: 'Reports',
        type: 'item',
        icon: <BsClipboardData />,
        url: '/dashboards/widgets',
        accessibleTo: ['all'],
      },
      {
        id: 'message',
        title: 'message',
        messageId: 'Message',
        type: 'item',
        icon: <MdMessage />,
        url: '/dashboards/widgets',
        accessibleTo: ['all'],
      },
      {
        id: 'settings',
        title: 'settings',
        messageId: 'Settings',
        type: 'item',
        icon: <RiDashboardLine />,
        url: '/dashboards/widgets',
        accessibleTo: ['all'],
      },
    ],
  },
];
export default routesConfig;
