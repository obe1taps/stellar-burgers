import { FC, memo } from 'react';
import { TTabMode } from '@utils-types';
import { IngredientsCategory } from '@components';

import styles from './burger-ingredients.module.css';
import { BurgerIngredientsUIProps } from './type';

const tabs: { value: TTabMode; label: string }[] = [
  { value: 'bun', label: 'Булки' },
  { value: 'main', label: 'Начинки' },
  { value: 'sauce', label: 'Соусы' }
];

export const BurgerIngredientsUI: FC<BurgerIngredientsUIProps> = memo(
  ({
    currentTab,
    buns,
    mains,
    sauces,
    titleBunRef,
    titleMainRef,
    titleSaucesRef,
    bunsRef,
    mainsRef,
    saucesRef,
    onTabClick
  }) => (
    <section
      className={styles.burger_ingredients}
      aria-label='Каталог ингредиентов'
    >
      <nav className={styles.menu} aria-label='Категории ингредиентов'>
        {tabs.map(({ value, label }) => (
          <button
            type='button'
            key={value}
            aria-pressed={currentTab === value}
            className={`${styles.tab} text text_type_main-default`}
            onClick={() => onTabClick(value)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className={styles.content}>
        <IngredientsCategory
          title='Булки'
          titleRef={titleBunRef}
          ingredients={buns}
          ref={bunsRef}
        />
        <IngredientsCategory
          title='Начинки'
          titleRef={titleMainRef}
          ingredients={mains}
          ref={mainsRef}
        />
        <IngredientsCategory
          title='Соусы'
          titleRef={titleSaucesRef}
          ingredients={sauces}
          ref={saucesRef}
        />
      </div>
    </section>
  )
);
