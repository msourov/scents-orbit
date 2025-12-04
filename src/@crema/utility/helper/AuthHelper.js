import {authRole} from 'shared/constants/AppConst';

export const getUserFromAuth0 = (user) => {
  if (user)
    return {
      id: 1,
      uid: user.sub,
      displayName: user.name,
      email: user.email,
      photoURL: user.picture,
      role: authRole.user,
    };
  return user;
};

export const getUserFromFirebase = (user) => {
  if (user)
    return {
      id: 1,
      uid: user.uid,
      displayName: user.displayName ? user.displayName : 'ANSARUL',
      email: user.email,
      // photoURL: user.photoURL ? user.photoURL : '/assets/images/avatar/A11.jpg',
      photoURL: user.photoURL ? user.photoURL : '',
      role: authRole.user,
    };
  return user;
};
export const getUserFromAWS = (user) => {
  if (user)
    return {
      id: 1,
      uid: user.username,
      displayName: user.attributes.name ? user.attributes.name : 'Crema User',
      email: user.attributes.email,
      photoURL: user.photoURL,
      role: authRole.user,
    };
  return user;
};

export const getUserFromJwtAuth = (user) => {
  // console.log(user);
  if (user) {
    const role = user?.is_customer
      ? 'customer'
      : user?.is_supplier
      ? 'supplier'
      : 'admin';
    // console.log(role);
    return {
      id: 1,
      uid: user._id,
      displayName: user.first_name + user.last_name,
      email: user.email,
      photoURL: user.avatar,
      role: role,
    };
  }
  return user;
};
