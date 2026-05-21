import type{HabitState,HabitsAction} from "../types/HabitType";
import { Priority } from "../types/HabitType";
const initialState: HabitState = {
  habits: [],
  filteredHabits:[]
};

export function habitsReducer(
  state: HabitState = initialState,
  action: HabitsAction
): HabitState {
  switch (action.type) {
    case "LOAD_ALL_HABITS":
        return {...state,habits:action.payload,filteredHabits:action.payload};
    case "ADD_HABIT":
      return { ...state, habits: [...state.habits, action.payload],filteredHabits:[...state.habits, action.payload] };
    case "DELETE_HABIT":
        return {...state,habits: state.habits.filter(habit=>habit.id!==action.payload),
            filteredHabits:state.habits.filter(note=>note.id!==action.payload)
        };
    case "UPDATE_HABIT":
  const updatedHabits = state.habits.map((habit) =>{
    if(habit.id===action.payload.id){
        return {...habit,habitLogs:action.payload.habitLogs}
    }
    else
        return habit;
  }
  );
    return {
    ...state,
    habits: updatedHabits,
    filteredHabits: updatedHabits,
  };
    case "SEARCH_BY_TITLE":
        return {...state,filteredHabits: state.habits.filter(habit=>
            habit.name===""||habit.name.toLowerCase().includes(action.payload.toLowerCase())
        )};
    case "SORT_BY_PRIORITY": {

  const priorityOrder = {
    [Priority.HIGH]: 3,
    [Priority.MEDIUM]: 2,
    [Priority.LOW]: 1,
  };

  const sortedHabits = [...state.filteredHabits].sort(
    (a, b) =>
      priorityOrder[b.priority] - priorityOrder[a.priority]
  );

  return {
    ...state,
    filteredHabits: sortedHabits,
  };
}
    default:
      return state;
  }
}