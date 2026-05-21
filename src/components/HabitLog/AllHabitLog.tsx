import { Box ,CircularProgress} from "@mui/material";
import { useFetch } from "../../hook/useFetch";
import type { Habit } from "../../types/HabitType";
import ErrorFallback from "../ErrorFallback/ErrorFallback";
import MonthlyHabitLog2 from "./MonthlyHabitLog2";
import { useEffect } from "react";
import { useApp } from "../../Context/AppContext";
export default function AllHabitLog(){
    const {data,loading,error,refetch}=useFetch<Habit[]>("http://localhost:3000/habits");
    const {state,dispatch} = useApp();
    useEffect(()=>{
        const userHabits = data?.filter(habit => habit.userId === state.auth.user?.email) || [];
        dispatch({type:"LOAD_ALL_HABITS",payload:userHabits});

    },[data]);
    const onRetry=()=>{
       refetch();
    }

    return (
        <Box >
            {loading&&<CircularProgress/>}
            {error&&<ErrorFallback message={error} onRetry={onRetry} />}
            {state.habits.filteredHabits?.length===0? <p>No habits found.</p>:state.habits.filteredHabits?.map((habit)=><MonthlyHabitLog2 key={habit.id} habitId={habit.id} habitName={habit.name} habitDesc={habit.desc} habitLogs={habit.habitLogs} />)}
        </Box>
    );
}