import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";

import { rootReducer } from "../Reducer/rootReducer";

import type { AuthAction, AuthState } from "../types/UserType";
import type { HabitsAction, HabitState } from "../types/HabitType";


// ---------- ROOT TYPES ----------

export type RootState = {
  auth: AuthState;
  habits: HabitState;
};

export type RootAction = AuthAction | HabitsAction;


// ---------- CONTEXT TYPES ----------

type AppContextType = {
  state: RootState;
  dispatch: Dispatch<RootAction>;
};


// ---------- INITIAL STATE ----------

const initialState: RootState = {
  auth: {
    user: null,
  },

  habits: {
    habits: [],
    filteredHabits: [],
  },
};


// ---------- CONTEXT ----------

const AppContext = createContext<AppContextType | undefined>(
  undefined
);


// ---------- CUSTOM HOOK ----------

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useApp must be used within AppProvider"
    );
  }

  return context;
}


// ---------- PROVIDER ----------

export function AppProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(
    rootReducer,
    initialState
  );

  return (
    <AppContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </AppContext.Provider>
  );
}