import { Fund } from '@/types/fund.type';

export enum APP_CONTEXT_TYPES {
  START_LOADING = 'START_LOADING',
  STOP_LOADING = 'STOP_LOADING',
  THEME = 'THEME',
  ADD_FUND_DATA = 'ADD_FUND_DATA',
  ADD_UPDATE_USER = 'ADD_UPDATE_USER',
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

type ContextUser = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
  role: string;
};

export type TInitialState = {
  isLoading: boolean;
  theme: Theme;
  fundData?: Fund;
  user: ContextUser | null;
};

export type TActions =
  | { type: APP_CONTEXT_TYPES.START_LOADING }
  | { type: APP_CONTEXT_TYPES.STOP_LOADING }
  | { type: APP_CONTEXT_TYPES.THEME }
  | { type: APP_CONTEXT_TYPES.ADD_FUND_DATA; payload: Fund }
  | { type: APP_CONTEXT_TYPES.ADD_UPDATE_USER; payload: ContextUser };

export type TContext = {
  state: TInitialState;
  theme: Theme;
  selectedCustomer: null;

  startLoading: () => void;
  stopLoading: () => void;
  updateTheme: (theme: Theme) => void;
  addFundData: (fundData: Fund) => void;
  addUpdateUser: (userDate: any) => void;
  setSelectedCustomer: (customer: any) => void;
};
