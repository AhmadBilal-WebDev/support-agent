'use client';

import React, {
  PropsWithChildren,
  createContext,
  useCallback,
  useEffect,
  useReducer,
  useState,
} from 'react';

import { Fund } from '@/types/fund.type';

import { APP_CONTEXT_TYPES, TContext, Theme } from './context-types';
import { appReducer, initialState } from './reducer';

export const AppContext = createContext<TContext>({
  state: initialState,
  theme: Theme.LIGHT,
  selectedCustomer: null,

  startLoading: () => {},
  stopLoading: () => {},
  updateTheme: () => {},
  addFundData: () => {},
  addUpdateUser: () => {},
  setSelectedCustomer: () => {},
});

const AppContextProvider = ({ children }: PropsWithChildren) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const [theme, setTheme] = useState(Theme.LIGHT);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);

  useEffect(() => {
    const selectedTheme = localStorage.getItem('theme') as Theme;
    if (theme) {
      setTheme(selectedTheme);
    } else {
      setTheme(Theme.LIGHT);
    }
  }, []);

  const startLoading = useCallback(() => {
    dispatch({ type: APP_CONTEXT_TYPES.START_LOADING });
  }, []);

  const stopLoading = useCallback(() => {
    dispatch({ type: APP_CONTEXT_TYPES.STOP_LOADING });
  }, []);

  const updateTheme = useCallback((theme: Theme) => {
    localStorage.setItem('theme', theme);
    setTheme(theme);
  }, []);

  const addFundData = useCallback((fundData: Fund) => {
    dispatch({ type: APP_CONTEXT_TYPES.ADD_FUND_DATA, payload: fundData });
  }, []);

  const addUpdateUser = useCallback((userDate: any) => {
    dispatch({ type: APP_CONTEXT_TYPES.ADD_UPDATE_USER, payload: userDate });
  }, []);

  const value = {
    state,
    startLoading,
    stopLoading,
    theme,
    updateTheme,
    addFundData,
    addUpdateUser,
    setSelectedCustomer,
    selectedCustomer,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
