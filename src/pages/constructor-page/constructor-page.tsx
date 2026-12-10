import { useDispatch, useSelector } from '../../services/store';

import styles from './constructor-page.module.css';

import { BurgerIngredients, BurgerConstructor } from '../../components';
import { Preloader } from '../../components/ui';
import { RequestError } from '../../components/ui/request-error/request-error';
import { fetchIngredients } from '../../services/slices/ingredientsSlice';

export const ConstructorPage = () => {
  const dispatch = useDispatch();
  const { isLoading, error, ingredients } = useSelector(
    (state) => state.ingredients
  );

  return (
    <main className={styles.containerMain}>
      <h1
        className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}
      >
        Соберите бургер
      </h1>
      {isLoading ? (
        <Preloader />
      ) : error ? (
        <RequestError
          message='Не удалось загрузить ингредиенты.'
          onRetry={() => dispatch(fetchIngredients())}
        />
      ) : ingredients.length ? (
        <div className={`${styles.main} pl-5 pr-5`}>
          <BurgerIngredients />
          <BurgerConstructor />
        </div>
      ) : (
        <p className='text text_type_main-default pl-5'>Каталог пока пуст.</p>
      )}
    </main>
  );
};
