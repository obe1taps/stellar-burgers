import { Preloader } from '@ui';
import { RequestError } from '../../components/ui/request-error/request-error';
import { ProfileOrdersUI } from '@ui-pages';
import { FC, useEffect } from 'react';

import { useDispatch, useSelector } from '../../services/store';
import { fetchProfileOrders } from '../../services/slices/profileOrdersSlice';

export const ProfileOrders: FC = () => {
  const dispatch = useDispatch();

  const { orders, isLoading, error, requestId } = useSelector(
    (state) => state.profileOrders
  );

  useEffect(() => {
    dispatch(fetchProfileOrders());
  }, [dispatch]);

  return (
    <ProfileOrdersUI orders={orders}>
      {isLoading || !requestId ? (
        <Preloader />
      ) : error ? (
        <RequestError
          message='Не удалось загрузить историю заказов.'
          onRetry={() => dispatch(fetchProfileOrders())}
        />
      ) : !orders.length ? (
        <p className='text text_type_main-default'>У вас пока нет заказов.</p>
      ) : null}
    </ProfileOrdersUI>
  );
};
