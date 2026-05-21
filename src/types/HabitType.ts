export enum HabitStatus {
  DONE = "DONE",
  RELAPSE = "RELAPSE",
  
}

export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
}
export interface HabitLog{
habitLogId:string,
date:string,
status:HabitStatus,
currentStreakDay:number,
dayCount:number,
}
export interface Habit{
id:string,
name:string,
desc:string,
priority:Priority,
habitLogs?:HabitLog[],
userId:string,
}
export type HabitState = {
  habits: Habit[];
  filteredHabits:Habit[];
};
export type UpdateHabitPayload={
  id:string;
  habitLogs:HabitLog[]
}

export type HabitsAction =
  | {type:"LOAD_ALL_HABITS";payload:Habit[]}
  | { type: "ADD_HABIT"; payload: Habit }
  | { type: "DELETE_HABIT"; payload: string }
  | { type: "UPDATE_HABIT"; payload: UpdateHabitPayload }
  | { type: "SORT_BY_PRIORITY"}
  | { type: "SEARCH_BY_TITLE";payload:string};