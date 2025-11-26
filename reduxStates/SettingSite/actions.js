import { START_LOADING, END_LOADING, OPEN_LOGIN } from "./types";

export const startLoading = () => {
  return {
    type: START_LOADING,
  };
};

export const endLoading = () => {
  return {
    type: END_LOADING,
  };
};

export const actionChangeLogin = (newStateLogin) => ({
  type: OPEN_LOGIN,
  payload: newStateLogin,
});
