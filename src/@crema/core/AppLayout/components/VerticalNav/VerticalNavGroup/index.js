import React from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import VerticalCollapse from '../VerticalCollapse';
import VerticalItem from '../VerticalItem';
import IntlMessages from '../../../../../utility/IntlMessages';
// import {checkPermission} from '../../../../../utility/helper/RouteHelper';
import {useSidebarContext} from '../../../../../utility/AppContextProvider/SidebarContextProvider';
import VerticalNavGroupItem from './VerticalNavGroupItem';

const VerticalNavGroup = ({item, level}) => {
  const {sidebarTextColor} = useSidebarContext();
  const user = JSON.parse(localStorage.getItem('user'));
  const role = user?.is_customer
    ? 'customer'
    : user?.is_supplier
    ? 'supplier'
    : 'admin';

  // const hasPermission = useMemo(
  //   () => checkPermission(item.permittedRole, user.role),
  //   [item.permittedRole, role],
  // );

  // if (!hasPermission) {
  //   return null;
  // }
  return (
    <>
      <VerticalNavGroupItem
        level={level}
        sidebarTextColor={sidebarTextColor}
        component='div'
        className={clsx('nav-item nav-item-header')}
      >
        {<IntlMessages id={item.messageId} />}
      </VerticalNavGroupItem>

      {item.children && (
        <>
          {item.children.map((item) => (
            <React.Fragment key={item.id}>
              {/* {item.type === 'group' && (
                <NavVerticalGroup item={item} level={level} role={role} />
              )} */}

              {item.type === 'collapse' && (
                <VerticalCollapse item={item} level={level} role={role} />
              )}

              {item.type === 'item' && (
                <VerticalItem item={item} level={level} role={role} />
              )}
            </React.Fragment>
          ))}
        </>
      )}
    </>
  );
};

VerticalNavGroup.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string,
    type: PropTypes.string,
    icon: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
    permittedRole: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
    messageId: PropTypes.string,
    children: PropTypes.array,
  }),
  level: PropTypes.number,
};

VerticalNavGroup.defaultProps = {};

const NavVerticalGroup = VerticalNavGroup;

export default NavVerticalGroup;
