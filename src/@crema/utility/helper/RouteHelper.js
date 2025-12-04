export const checkPermission = (routeRole, userRole) => {
  if (!routeRole || routeRole[0] === 'all') {
    return true;
  } else return routeRole.includes(userRole);
};
