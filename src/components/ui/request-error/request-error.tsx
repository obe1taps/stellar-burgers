import { Button } from '@zlden/react-developer-burger-ui-components';
import styles from './request-error.module.css';

type Props = {
  message: string;
  onRetry?: () => void;
};

export const RequestError = ({ message, onRetry }: Props) => (
  <div className={styles.notice}>
    <p className='text text_type_main-default' role='alert'>
      {message}
    </p>
    {onRetry && (
      <Button htmlType='button' type='secondary' onClick={onRetry}>
        Повторить
      </Button>
    )}
  </div>
);
