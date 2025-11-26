import { START_LOADING, END_LOADING, OPEN_LOGIN } from "./types";

const initialState = {
  loading: false,
  openLogin: false,
};

const settingReducer = (state = initialState, action) => {
  switch (action.type) {
    case START_LOADING: {
      return {
        ...state,
        loading: true,
      };
    }
    case END_LOADING: {
      return {
        ...state,
        loading: false,
      };
    }
    case OPEN_LOGIN: {
      return {
        ...state,
        openLogin: action?.payload,
      };
    }
    default:
      return state;
  }
};

export default settingReducer;
