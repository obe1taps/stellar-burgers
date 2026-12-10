import { FC, SyntheticEvent, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { RegisterUI } from '@ui-pages';

import { useDispatch, useSelector } from '../../services/store';
import { registerUser } from '../../services/slices/authSlice';

export const Register: FC = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const isSubmitting = useSelector((state) => state.auth.isLoading);
  const [errorText, setErrorText] = useState('');
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorText('');
    const action = await dispatch(
      registerUser({ name: userName, email, password })
    );
    if (registerUser.rejected.match(action)) {
      setErrorText(action.error.message || 'Не удалось зарегистрироваться.');
    }
  };

  return (
    <RegisterUI
      errorText={errorText}
      isSubmitting={isSubmitting}
      returnState={location.state}
      email={email}
      userName={userName}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      setUserName={setUserName}
      handleSubmit={handleSubmit}
    />
  );
};
