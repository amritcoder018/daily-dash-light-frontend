import { useState, useEffect } from "react";
import type { HabitLog } from "../../types/HabitType";
import StepTwoCalendar from "./StepTwoCalender";
import { HabitStatus } from "../../types/HabitType";
import { useApp } from "../../Context/AppContext";
import { Box ,Button} from "@mui/material";

type Props = {
  id: string;
  setTodayStatus?:(status:"yes"|"no"|"na")=>void;
  updateHabitLogs?:(logs:HabitLog[])=>void;
};

export default function UpdateHabitCalendar({ id, setTodayStatus,updateHabitLogs }: Props) {
  const {state,dispatch}=useApp();
  const habit=state.habits.habits.find(habit=>habit.id===id);
  const [habitLogs, setHabitLogs] = useState<HabitLog[]>([]);
  const [relapseDates, setRelapseDates] = useState<string[]>([]);
  const [initialRelapseDates, setInitialRelapseDates] = useState<string[]>([]);
  const [startDate, setStartDate] = useState("");
  const [loading, setLoading] = useState(false);

  // Load + initialize
  useEffect(() => {
    if (!habit?.habitLogs) return;
    const sortedLogs = [...habit.habitLogs].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const relapse = sortedLogs
      .filter(log => log.status === HabitStatus.RELAPSE)
      .map(log => log.date);
    setHabitLogs(sortedLogs);
    setRelapseDates(relapse);
    setInitialRelapseDates(relapse);
    setStartDate(sortedLogs[0]?.date || "");
  }, []);

  // Sync habitLogs when relapseDates changes
  useEffect(() => {
    if(habitLogs.length===0) return;
    const updatedLogs = habitLogs.map(log => {
      const isRelapse = relapseDates.includes(log.date);

      if (
        (isRelapse && log.status === HabitStatus.RELAPSE) ||
        (!isRelapse && log.status === HabitStatus.DONE)
      ) {
        return log;
      }

      return {
        ...log,
        status: isRelapse ? HabitStatus.RELAPSE : HabitStatus.DONE,
      };
    });

    setHabitLogs(updatedLogs);

  }, [relapseDates]);

  // Detect changes (based on relapseDates)
  const isChanged =
    JSON.stringify(relapseDates) !== JSON.stringify(initialRelapseDates);

  // API call
  const generateHabitLogs = (lastDate: string,habitId:string):HabitLog[] => {
      const today = new Date();
      const start = new Date(lastDate);
      start.setDate(start.getDate() + 1);
      const logs: HabitLog[] = [];
      let dayCount = 0;
      let streak = 0;
  
      for (
        let d = start;
        d <= today;
        d.setDate(d.getDate() + 1)
      ) {

        const dateStr = d.toISOString().split("T")[0];
        const isRelapse = relapseDates.includes(dateStr);
        if (isRelapse) {
          streak = 0;
        } else {
          streak++;
        }
  
        dayCount++;
        logs.push({
          habitLogId: habitId+"-"+dateStr,
          date: dateStr,
          status: isRelapse ? HabitStatus.RELAPSE : HabitStatus.DONE,
          currentStreakDay: streak,
          dayCount
        });
  
      
      }
  
      return logs;
    };
  const handleUpdate = async () => {
    const finalLogs: HabitLog[] =generateHabitLogs(habitLogs[0].date,id);
    try {
      setLoading(true);

      const res = await fetch(`http://localhost:3000/habits/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ habitLogs: finalLogs }),
      });

      if (!res.ok) throw new Error("Update failed");
      else{
         updateHabitLogs?(updateHabitLogs(finalLogs)):null;
        dispatch({type:"UPDATE_HABIT",payload:{id,habitLogs:finalLogs}});
      }
            const todayStatus= finalLogs.find(log=>log.date===new Date().toISOString().split("T")[0])?.status;
       setTodayStatus?(setTodayStatus(todayStatus==="DONE"?"yes":"no")):null;
      setInitialRelapseDates(relapseDates);
    } catch (err) {
      console.error("Update failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ mt: 3 }}>
      <StepTwoCalendar
        startDate={startDate}
        relapseDates={relapseDates}
        setRelapseDates={setRelapseDates}
      />
      <Button variant="contained" onClick={handleUpdate} disabled={!isChanged || loading}>
        {loading ? "Updating..." : "Update"}
      </Button>
    </Box>
  );
}