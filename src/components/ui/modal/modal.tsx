import { FC, memo, useId } from 'react';

import styles from './modal.module.css';

import { CloseIcon } from '@zlden/react-developer-burger-ui-components';
import { TModalUIProps } from './type';
import { ModalOverlayUI } from '@ui';

export const ModalUI: FC<TModalUIProps> = memo(
  ({ title, onClose, children }) => {
    const titleId = useId();
    return (
      <>
        <div
          className={styles.modal}
          role='dialog'
          aria-modal='true'
          aria-labelledby={title ? titleId : undefined}
          aria-label={title ? undefined : 'Заказ оформлен'}
          data-testid='modal'
        >
          <div className={styles.header}>
            <h3
              id={titleId}
              className={`${styles.title} text text_type_main-large`}
            >
              {title}
            </h3>
            <button
              className={styles.button}
              type='button'
              onClick={onClose}
              aria-label='Закрыть'
              data-testid='modal-close-button'
            >
              <CloseIcon type='primary' />
            </button>
          </div>
          <div className={styles.content}>{children}</div>
        </div>
        <ModalOverlayUI onClick={onClose} />
      </>
    );
  }
);
