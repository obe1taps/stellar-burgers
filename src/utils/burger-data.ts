import type { TIngredient, TOrder, TOrdersData, TUser } from './types';
import {
  getFeedsApi,
  getIngredientsApi,
  getOrderByNumberApi,
  getOrdersApi,
  getUserApi,
  orderBurgerApi
} from './burger-api';
import { getCookie } from './cookie';

export interface BurgerData {
  getIngredients(): Promise<TIngredient[]>;
  getFeed(): Promise<TOrdersData>;
  getHistory(): Promise<TOrder[]>;
  getOrder(number: number): Promise<TOrder | null>;
  createOrder(ingredients: string[]): Promise<TOrder>;
  getUser(): Promise<TUser>;
}

export const isDemoMode = process.env.BURGER_MODE === 'demo';

const realData: BurgerData = {
  getIngredients: getIngredientsApi,
  getFeed: getFeedsApi,
  getHistory: getOrdersApi,
  async getOrder(number) {
    const { orders } = await getOrderByNumberApi(number);
    return orders.find((order) => order.number === number) ?? null;
  },
  async createOrder(ingredients) {
    const { order } = await orderBurgerApi(ingredients);
    return { ...order, ingredients };
  },
  async getUser() {
    const { user } = await getUserApi();
    return user;
  }
};

export const hasBurgerSession = () =>
  isDemoMode ||
  Boolean(getCookie('accessToken') || localStorage.getItem('refreshToken'));

export const getBurgerData = async (): Promise<BurgerData> =>
  isDemoMode ? (await import('../demo/demo-data')).demoData : realData;
