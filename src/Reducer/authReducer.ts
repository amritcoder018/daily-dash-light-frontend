import type { AuthState, AuthAction } from "../types/UserType";

export const initialState: AuthState = {
  user: null,
};

export function authReducer(
  state: AuthState,
  action: AuthAction
): AuthState {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload };

    case "LOGOUT":
      return { ...state, user: null };
   case "UPDATE_NAME":

  if (!state.user) {
    return state;
  }

  return {
    ...state,

    user: {
      ...state.user,
      name: action.payload,
    },
  };
    default:
      return state;
  }
}