import { FC } from 'react';
import { useParams } from 'react-router-dom';

import { Preloader } from '../ui/preloader';
import { IngredientDetailsUI } from '../ui/ingredient-details';

import { useDispatch, useSelector } from '../../services/store';
import { fetchIngredients } from '../../services/slices/ingredientsSlice';
import { RequestError } from '../ui/request-error/request-error';

export const IngredientDetails: FC = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const { ingredients, isLoading, error } = useSelector(
    (state) => state.ingredients
  );
  const ingredientData = ingredients.find(
    (ingredient) => ingredient._id === id
  );

  if (isLoading) return <Preloader />;
  if (error) {
    return (
      <RequestError
        message='Не удалось загрузить ингредиент.'
        onRetry={() => dispatch(fetchIngredients())}
      />
    );
  }
  if (!ingredientData) return <RequestError message='Ингредиент не найден.' />;

  return <IngredientDetailsUI ingredientData={ingredientData} />;
};
