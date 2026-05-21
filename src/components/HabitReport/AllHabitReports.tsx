import { Box} from "@mui/material";
import HabitReport from "./HabitReport";
import { useApp } from "../../Context/AppContext";
export default function AllHabitReports(){
    const {state} = useApp();
    return (
        <Box >
            {state.habits.habits.map((habit)=><HabitReport key={habit.id} habit={habit} />)}
        </Box>
    );
}