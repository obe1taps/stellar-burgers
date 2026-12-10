import type { TIngredient } from '@utils-types';

const bunImage = new URL('../demo/assets/bun-02.png', import.meta.url).href;
const fillingImage = new URL('../demo/assets/meat-01.png', import.meta.url)
  .href;

export const storybookBun: TIngredient = {
  _id: '643d69a5c3f7b9001cfa093c',
  name: 'Краторная булка N-200i',
  type: 'bun',
  proteins: 80,
  fat: 24,
  carbohydrates: 53,
  calories: 420,
  price: 1255,
  image: bunImage,
  image_large: new URL('../demo/assets/bun-02-large.png', import.meta.url).href,
  image_mobile: bunImage
};

export const storybookFilling: TIngredient = {
  _id: '643d69a5c3f7b9001cfa0941',
  name: 'Биокотлета из марсианской Магнолии',
  type: 'main',
  proteins: 420,
  fat: 142,
  carbohydrates: 242,
  calories: 4242,
  price: 424,
  image: fillingImage,
  image_large: fillingImage,
  image_mobile: fillingImage
};
