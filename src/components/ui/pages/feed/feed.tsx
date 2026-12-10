import { FC, memo } from 'react';

import styles from './feed.module.css';

import { FeedUIProps } from './type';
import { OrdersList, FeedInfo } from '@components';
import { RefreshButton } from '@zlden/react-developer-burger-ui-components';

export const FeedUI: FC<FeedUIProps> = memo(
  ({ orders, total, totalToday, handleGetFeeds }) => (
    <main className={styles.containerMain}>
      <div className={`${styles.titleBox} mt-10 mb-5`}>
        <h1 className={`${styles.title} text text_type_main-large`}>
          Лента заказов
        </h1>
        <RefreshButton text='Обновить' onClick={handleGetFeeds} />
      </div>

      <div className={styles.main}>
        <div className={styles.columnOrders}>
          {orders.length ? (
            <OrdersList orders={orders} />
          ) : (
            <p className='text text_type_main-default'>
              В ленте пока нет заказов.
            </p>
          )}
        </div>

        <div className={styles.columnInfo}>
          <FeedInfo orders={orders} total={total} totalToday={totalToday} />
        </div>
      </div>
    </main>
  )
);
