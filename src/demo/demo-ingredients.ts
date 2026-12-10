import type { TIngredient, TTabMode } from '../utils/types';

const ingredient = (
  id: string,
  name: string,
  type: TTabMode,
  price: number,
  image: string,
  nutrition: {
    proteins: number;
    fat: number;
    carbohydrates: number;
    calories: number;
  },
  imageLarge = image
): TIngredient => ({
  _id: id,
  name,
  type,
  price,
  ...nutrition,
  image,
  image_large: imageLarge,
  image_mobile: image
});

export const demoIngredients = [
  ingredient(
    'bun-02',
    'Краторная булка N-200i',
    'bun',
    1255,
    new URL('./assets/bun-02.png', import.meta.url).href,
    { proteins: 80, fat: 24, carbohydrates: 53, calories: 420 },
    new URL('./assets/bun-02-large.png', import.meta.url).href
  ),
  ingredient(
    'bun-01',
    'Флюоресцентная булка R2-D3',
    'bun',
    988,
    new URL('./assets/bun-01.png', import.meta.url).href,
    { proteins: 44, fat: 26, carbohydrates: 85, calories: 643 }
  ),
  ingredient(
    'meat-01',
    'Биокотлета из марсианской Магнолии',
    'main',
    424,
    new URL('./assets/meat-01.png', import.meta.url).href,
    { proteins: 420, fat: 142, carbohydrates: 242, calories: 4242 }
  ),
  ingredient(
    'meat-02',
    'Филе Люминесцентного тетраодонтимформа',
    'main',
    988,
    new URL('./assets/meat-02.png', import.meta.url).href,
    { proteins: 28, fat: 12, carbohydrates: 6, calories: 244 }
  ),
  ingredient(
    'meat-03',
    'Мясо бессмертных моллюсков Protostomia',
    'main',
    1337,
    new URL('./assets/meat-03.png', import.meta.url).href,
    { proteins: 32, fat: 8, carbohydrates: 2, calories: 208 }
  ),
  ingredient(
    'meat-04',
    'Говяжий метеорит (отбивная)',
    'main',
    3000,
    new URL('./assets/meat-04.png', import.meta.url).href,
    { proteins: 31, fat: 22, carbohydrates: 4, calories: 338 }
  ),
  ingredient(
    'cheese',
    'Сыр с астероидной плесенью',
    'main',
    4142,
    new URL('./assets/cheese.png', import.meta.url).href,
    { proteins: 21, fat: 24, carbohydrates: 2, calories: 308 }
  ),
  ingredient(
    'core',
    'Хрустящие минеральные кольца',
    'main',
    300,
    new URL('./assets/core.png', import.meta.url).href,
    { proteins: 3, fat: 7, carbohydrates: 20, calories: 155 }
  ),
  ingredient(
    'sauce-01',
    'Соус Spicy-X',
    'sauce',
    90,
    new URL('./assets/sauce-01.png', import.meta.url).href,
    { proteins: 2, fat: 4, carbohydrates: 11, calories: 88 }
  ),
  ingredient(
    'sauce-02',
    'Соус фирменный Space Sauce',
    'sauce',
    80,
    new URL('./assets/sauce-02.png', import.meta.url).href,
    { proteins: 3, fat: 9, carbohydrates: 7, calories: 121 }
  ),
  ingredient(
    'sauce-03',
    'Соус традиционный галактический',
    'sauce',
    15,
    new URL('./assets/sauce-03.png', import.meta.url).href,
    { proteins: 1, fat: 2, carbohydrates: 12, calories: 70 }
  )
];
