import type { RootState } from "../Context/AppContext";
import { authReducer } from "./authReducer";
import { habitsReducer } from "./habitReducer";

export const rootReducer = (state: RootState, action: any) => {
  return {
    auth: authReducer(state?.auth, action),
    habits: habitsReducer(state?.habits, action),
  };
};