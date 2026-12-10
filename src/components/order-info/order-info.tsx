import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { TIngredient } from '@utils-types';

import { Preloader } from '../ui/preloader';
import { OrderInfoUI } from '../ui/order-info';
import { RequestError } from '../ui/request-error/request-error';
import { useDispatch, useSelector } from '../../services/store';
import { getOrderByNumber } from '../../services/slices/orderSlice';
import { fetchProfileOrders } from '../../services/slices/profileOrdersSlice';
import { fetchIngredients } from '../../services/slices/ingredientsSlice';

export const OrderInfo = ({ personal = false }: { personal?: boolean }) => {
  const dispatch = useDispatch();
  const { number } = useParams();
  const orderNumber = Number(number);
  const validNumber =
    /^\d+$/.test(number ?? '') &&
    Number.isSafeInteger(orderNumber) &&
    orderNumber > 0;
  const {
    ingredients,
    isLoading: ingredientsLoading,
    error: ingredientsError
  } = useSelector((state) => state.ingredients);
  const feedOrders = useSelector((state) => state.feed.orders);
  const profile = useSelector((state) => state.profileOrders);
  const detail = useSelector((state) => state.order);
  const orderFromList = (personal ? profile.orders : feedOrders).find(
    (order) => order.number === orderNumber
  );
  const orderData =
    orderFromList ||
    (!personal && detail.orderByNumber?.number === orderNumber
      ? detail.orderByNumber
      : null);
  const loadOrder = () =>
    personal
      ? dispatch(fetchProfileOrders())
      : dispatch(getOrderByNumber(orderNumber));

  useEffect(() => {
    if (!validNumber || orderFromList) return;
    if (personal) {
      dispatch(fetchProfileOrders());
    } else {
      dispatch(getOrderByNumber(orderNumber));
    }
  }, [dispatch, orderFromList, orderNumber, personal, validNumber]);

  const orderInfo = useMemo(() => {
    if (!orderData) return null;

    const ingredientsById = new Map(
      ingredients.map((item) => [item._id, item])
    );
    const ingredientsInfo: Record<string, TIngredient & { count: number }> = {};

    for (const id of orderData.ingredients) {
      const ingredient = ingredientsById.get(id);
      if (ingredient) {
        ingredientsInfo[id] = {
          ...ingredient,
          count: (ingredientsInfo[id]?.count ?? 0) + 1
        };
      }
    }

    return {
      ...orderData,
      ingredientsInfo,
      date: new Date(orderData.createdAt),
      total: Object.values(ingredientsInfo).reduce(
        (sum, item) => sum + item.price * item.count,
        0
      )
    };
  }, [orderData, ingredients]);

  if (!validNumber)
    return <RequestError message='Некорректный номер заказа.' />;
  if (ingredientsError) {
    return (
      <RequestError
        message='Не удалось загрузить состав заказа.'
        onRetry={() => dispatch(fetchIngredients())}
      />
    );
  }
  const detailLoading = personal
    ? profile.isLoading || !profile.requestId
    : detail.orderByNumberRequest || detail.requestedNumber !== orderNumber;
  const detailError = personal ? profile.error : detail.detailError;
  if (ingredientsLoading || (!orderInfo && detailLoading)) return <Preloader />;
  if (!orderInfo && detailError) {
    return (
      <RequestError message='Не удалось загрузить заказ.' onRetry={loadOrder} />
    );
  }
  if (!orderInfo) return <RequestError message='Заказ не найден.' />;

  return <OrderInfoUI orderInfo={orderInfo} />;
};
