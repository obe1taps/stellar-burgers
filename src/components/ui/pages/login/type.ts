import { Dispatch, SetStateAction } from 'react';
import { PageUIProps } from '../common-type';

export type LoginUIProps = PageUIProps & {
  password: string;
  returnState?: unknown;
  setPassword: Dispatch<SetStateAction<string>>;
};
