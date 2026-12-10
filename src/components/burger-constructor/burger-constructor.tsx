import { FC, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { TConstructorIngredient } from '@utils-types';
import { BurgerConstructorUI } from '@ui';

import { useDispatch, useSelector } from '../../services/store';
import {
  clearOrderModalData,
  createOrder
} from '../../services/slices/orderSlice';
import { clearConstructor } from '../../services/slices/constructorSlice';
import { isDemoMode } from '../../utils/burger-data';
import { fetchFeeds } from '../../services/slices/feedSlice';

export const BurgerConstructor: FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const constructorItems = useSelector((state) => state.constructorItems);
  const { isAuth, isAuthChecked } = useSelector((state) => state.auth);

  const orderRequest = useSelector((state) => state.order.orderRequest);
  const orderModalData = useSelector((state) => state.order.orderModalData);
  const orderError = useSelector((state) => state.order.error);

  const onOrderClick = () => {
    if (!constructorItems.bun || orderRequest || !isAuthChecked) return;
    if (!isAuth) {
      navigate('/login', { state: { from: location } });
      return;
    }

    const ingredientsIds = [
      constructorItems.bun._id,
      ...constructorItems.ingredients.map((ingredient) => ingredient._id),
      constructorItems.bun._id
    ];

    dispatch(createOrder(ingredientsIds)).then((res) => {
      if (res.meta.requestStatus === 'fulfilled') {
        dispatch(clearConstructor());
        dispatch(fetchFeeds());
      }
    });
  };

  const closeOrderModal = () => {
    dispatch(clearOrderModalData());
  };

  const price = useMemo(
    () =>
      (constructorItems.bun ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      isDemo={isDemoMode}
      orderError={orderError}
      checkoutDisabled={!constructorItems.bun || !isAuthChecked || orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};
