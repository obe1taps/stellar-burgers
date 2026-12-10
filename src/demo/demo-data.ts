import type { BurgerData } from '../utils/burger-data';
import type { TOrder } from '../utils/types';
import { demoIngredients } from './demo-ingredients';

const storageKey = 'stellar-burgers.demo-orders.v1';
const firstDemoOrder = 48127;
const ingredientsById = new Map(
  demoIngredients.map((item) => [item._id, item])
);
const demoUser = { name: 'Пилот «Стеллар»', email: 'pilot@example.test' };

const makeOrder = (
  number: number,
  name: string,
  status: string,
  ingredients: string[],
  createdAt: string
): TOrder => ({
  _id: `demo-${number}`,
  number,
  name,
  status,
  ingredients,
  createdAt,
  updatedAt: createdAt
});

const examples = [
  {
    name: 'Краторный Spicy бургер',
    status: 'done',
    ingredients: ['bun-02', 'meat-01', 'sauce-01', 'bun-02']
  },
  {
    name: 'Флюоресцентный бургер Space Sauce',
    status: 'pending',
    ingredients: ['bun-01', 'meat-02', 'cheese', 'sauce-02', 'bun-01']
  },
  {
    name: 'Бургер с говяжьим метеоритом',
    status: 'done',
    ingredients: ['bun-02', 'meat-04', 'sauce-01', 'bun-02']
  },
  {
    name: 'Галактический бургер с моллюсками',
    status: 'done',
    ingredients: ['bun-01', 'meat-03', 'sauce-03', 'core', 'bun-01']
  },
  {
    name: 'Магнолия с астероидным сыром',
    status: 'pending',
    ingredients: ['bun-02', 'meat-01', 'cheese', 'bun-02']
  },
  {
    name: 'Флюоресцентный бургер с филе',
    status: 'done',
    ingredients: ['bun-01', 'meat-02', 'sauce-02', 'bun-01']
  }
].map(({ name, status, ingredients }, index) =>
  makeOrder(
    firstDemoOrder - index - 1,
    name,
    status,
    ingredients,
    new Date(Date.now() - (index + 1) * 15 * 60 * 1000).toISOString()
  )
);

const isDemoOrder = (order: unknown): order is TOrder => {
  if (typeof order !== 'object' || order === null) return false;
  const { _id, number, name, status, ingredients, createdAt, updatedAt } =
    order as Partial<TOrder>;
  return (
    typeof number === 'number' &&
    Number.isSafeInteger(number) &&
    number >= firstDemoOrder &&
    _id === `demo-${number}` &&
    typeof name === 'string' &&
    status === 'created' &&
    Array.isArray(ingredients) &&
    ingredients.every((id) => ingredientsById.has(id)) &&
    typeof createdAt === 'string' &&
    !Number.isNaN(Date.parse(createdAt)) &&
    updatedAt === createdAt
  );
};

let localOrders: TOrder[] | undefined;
const getLocalOrders = () => {
  if (localOrders) return localOrders;
  try {
    const saved: unknown = JSON.parse(
      sessionStorage.getItem(storageKey) || '[]'
    );
    localOrders = Array.isArray(saved) ? saved.filter(isDemoOrder) : [];
  } catch {
    localOrders = [];
  }
  return localOrders;
};

export const demoData: BurgerData = {
  async getIngredients() {
    return demoIngredients;
  },
  async getFeed() {
    const completed = examples.filter((order) => order.status === 'done');
    const today = new Date().toDateString();
    return {
      orders: [...getLocalOrders(), ...examples],
      total: completed.length,
      totalToday: completed.filter(
        (order) => new Date(order.createdAt).toDateString() === today
      ).length
    };
  },
  async getHistory() {
    return [...getLocalOrders(), ...examples.slice(0, 3)];
  },
  async getOrder(number) {
    return (
      [...getLocalOrders(), ...examples].find(
        (order) => order.number === number
      ) ?? null
    );
  },
  async createOrder(ingredients) {
    const bun = ingredientsById.get(ingredients[0]);
    if (
      ingredients.length < 2 ||
      bun?.type !== 'bun' ||
      bun._id !== ingredients[ingredients.length - 1] ||
      ingredients
        .slice(1, -1)
        .some(
          (id) =>
            !ingredientsById.has(id) || ingredientsById.get(id)?.type === 'bun'
        )
    ) {
      throw new Error(
        'В конструкторе отсутствует булка или указан неизвестный ингредиент.'
      );
    }

    const orders = getLocalOrders();
    const number = orders.reduce(
      (next, order) => Math.max(next, order.number + 1),
      firstDemoOrder
    );
    const order = makeOrder(
      number,
      'Бургер по вашему рецепту',
      'created',
      [...ingredients],
      new Date().toISOString()
    );
    const nextOrders = [order, ...orders];
    sessionStorage.setItem(storageKey, JSON.stringify(nextOrders));
    localOrders = nextOrders;
    return order;
  },
  async getUser() {
    return demoUser;
  }
};
