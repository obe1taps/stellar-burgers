import { FC, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { ProfileMenuUI } from '@ui';
import { useDispatch, useSelector } from '../../services/store';
import { logoutUser } from '../../services/slices/authSlice';
import { isDemoMode } from '../../utils/burger-data';

export const ProfileMenu: FC = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const isLoading = useSelector((state) => state.auth.isLoading);
  const [logoutError, setLogoutError] = useState(false);

  const handleLogout = async () => {
    if (isLoading) return;
    setLogoutError(false);
    const result = await dispatch(logoutUser());
    setLogoutError(logoutUser.rejected.match(result));
  };

  return (
    <>
      <ProfileMenuUI
        handleLogout={isDemoMode ? undefined : handleLogout}
        pathname={pathname}
        isLoading={isLoading}
      />
      {logoutError && (
        <p className='text text_type_main-default mt-4' role='alert'>
          Не удалось выйти. Попробуйте ещё раз.
        </p>
      )}
    </>
  );
};
