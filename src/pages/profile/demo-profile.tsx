import { ProfileMenu } from '@components';
import { useSelector } from '../../services/store';
import commonStyles from '../../components/ui/pages/common.module.css';
import styles from '../../components/ui/pages/profile/profile.module.css';

export const DemoProfile = () => {
  const name = useSelector((state) => state.auth.user?.name);

  return (
    <main className={`${commonStyles.container} ${styles.container}`}>
      <nav className={`mt-30 mr-15 ${styles.menu}`} aria-label='Личный кабинет'>
        <ProfileMenu />
      </nav>
      <section className={`mt-30 ${styles.form}`}>
        <h1 className='text text_type_main-large mb-6'>Демо-профиль</h1>
        <p className='text text_type_main-medium mb-4'>{name}</p>
        <p className='text text_type_main-default text_color_inactive'>
          Готовый профиль для знакомства с конструктором и историей заказов.
        </p>
      </section>
    </main>
  );
};
