import { FC, SyntheticEvent, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { LoginUI } from '@ui-pages';

import { useDispatch, useSelector } from '../../services/store';
import { loginUser } from '../../services/slices/authSlice';

export const Login: FC = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const isSubmitting = useSelector((state) => state.auth.isLoading);
  const [errorText, setErrorText] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorText('');
    const action = await dispatch(loginUser({ email, password }));
    if (loginUser.rejected.match(action)) {
      setErrorText(action.error.message || 'Не удалось войти.');
    }
  };

  return (
    <LoginUI
      errorText={errorText}
      isSubmitting={isSubmitting}
      returnState={location.state}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};
