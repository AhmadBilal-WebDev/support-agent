import {
  APP_CONTEXT_TYPES,
  TActions,
  TInitialState,
  Theme,
} from './context-types';

export const initialState: TInitialState = {
  isLoading: false,
  theme: Theme.LIGHT,
  user: null,
};

export const appReducer = (state = initialState, action: TActions) => {
  switch (action.type) {
    case APP_CONTEXT_TYPES.START_LOADING:
      return {
        ...state,
        isLoading: true,
      };
    case APP_CONTEXT_TYPES.STOP_LOADING:
      return {
        ...state,
        isLoading: false,
      };
    case APP_CONTEXT_TYPES.ADD_FUND_DATA:
      return {
        ...state,
        fundData: action.payload,
      };
    case APP_CONTEXT_TYPES.ADD_UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    default:
      return state;
  }
};
