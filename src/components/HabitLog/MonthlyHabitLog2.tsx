import { useEffect, useState } from "react";
import "./MonthlyHabitLog.css";
import HabitCell from "./HabitCell";
import HabitQuestion from './HabitQuestion';
import EditIcon from "@mui/icons-material/Edit";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import {  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Stack,
  Chip,
  Tooltip,
  alpha } from "@mui/material";
import UpdateHabitCalendar from "../Add-Update-Habit/UpdateHabitCalendar";
import { HabitStatus } from "../../types/HabitType";
import type{HabitLog} from "../../types/HabitType";
import {useApp} from "../../Context/AppContext";
type MonthlyHabitLogType = {
  habitId:string,
  habitName: string|undefined;
  habitDesc: string|undefined;
  habitLogs?:HabitLog[];
};

function MonthlyHabitLog2({
  habitId,
  habitName,
  habitDesc,
  habitLogs,
}: MonthlyHabitLogType) {
  const {state,dispatch}=useApp();
  const [todayStatus,setTodayStatus]=useState<'yes'|'no'|'na'>('na');
  const [currentDate] = useState(new Date());
  const [displayCalendar, setDisplayCalendar] = useState(true);
  const [filteredData,setFilteredData]=useState<HabitLog[]>([]);
  const [nextEnabaled, setNextEnabled] = useState(false);
  const [prevEnabled, setPrevEnabled] = useState(true);
  const [dispDate, setDispDate] = useState(new Date());
  const [lastDate, setLastDate] = useState(new Date());
  const [data,setData]=useState<HabitLog[]|undefined>(habitLogs);
  const editTodayStatus=()=>{
    setTodayStatus("na");
  }
  const setUpdatedLogs=(logs:HabitLog[])=>{
    setData(logs);
  }
  useEffect(() => {
  if(data){
    const lastDate = new Date(data[0].date);
        setLastDate(lastDate);

        if (
          lastDate.getMonth() === currentDate.getMonth() &&
          lastDate.getFullYear() === currentDate.getFullYear()
        ) {
          setPrevEnabled(false);
        }
        setFilteredData(data.filter((item) => {
    const itemDate = new Date(item.date);
    return (
      itemDate.getMonth() === dispDate.getMonth() &&
      itemDate.getFullYear() === dispDate.getFullYear()
    );
  }));
const today = new Date().toISOString().split("T")[0];
const yesterdayDate = new Date(today);
yesterdayDate.setDate(new Date().getDate() - 1);
const yesterday= yesterdayDate.toISOString().split("T")[0];

const exists = data.some(log => log.date === today||log.date===yesterday);

setDisplayCalendar(exists);  }
  }, [dispDate,data,currentDate]);
 const handleUpdate = async (finalLogs: HabitLog[], id: string) => {
    try {

      const res = await fetch(`http://localhost:3000/habits/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ habitLogs: finalLogs }),
      });

      if (!res.ok) throw new Error("Update failed");
      else{
        dispatch({type:"UPDATE_HABIT",payload:{id,habitLogs:finalLogs}});
      }
    } catch (err) {
      console.error("Update failed:", err);
    } 
  };

 useEffect(() => {
    if(todayStatus!=="na"){
        setDisplayCalendar(true);
    }
  const updateHabit = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const yesterdayDate = new Date();
      yesterdayDate.setDate(new Date().getDate() - 1);
      const yesterday = yesterdayDate.toISOString().split("T")[0];
      const todayLog = habitLogs?.find(log => log.date === today);
      const yesterdayLog = habitLogs?.find(log => log.date === yesterday);

      if (todayLog) {
        setTodayStatus(todayLog.status === HabitStatus.DONE ? "yes" : "no");
      } else {
        if(yesterdayLog&&todayStatus!=="na"){
     const finalLogs: HabitLog[] = [
  ...(habitLogs ?? []),
  {
    habitLogId: habitId + "-" + today,
    date: today,
    status: todayStatus === "yes" ? HabitStatus.DONE : HabitStatus.RELAPSE,
    currentStreakDay:
      todayStatus === "yes"
        ? (yesterdayLog?.currentStreakDay ?? 0) + 1
        : 0,
    dayCount: yesterdayLog ? yesterdayLog.dayCount + 1 : 1,
  },
];
handleUpdate(finalLogs, habitId);
setFilteredData(finalLogs.filter((item) => {
    const itemDate = new Date(item.date);
    return (
      itemDate.getMonth() === dispDate.getMonth() &&
      itemDate.getFullYear() === dispDate.getFullYear()
    );
  }));
      }
    } 
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  updateHabit();
}, [todayStatus]);
  


  // 🔥 Calculate skip cells (IMPORTANT)
  const firstDayOfMonth = new Date(
    dispDate.getFullYear(),
    dispDate.getMonth(),
    1
  ).getDay(); // 0 = Sun

  const skipCells = Array.from({ length: firstDayOfMonth });

  // 🔥 Navigation
  const goToPreviousMonth = () => {
    const newDispDate = new Date(
      dispDate.getFullYear(),
      dispDate.getMonth() - 1,
      1
    );
    setDispDate(newDispDate);
    setNextEnabled(true);

    if (
      lastDate.getMonth() === newDispDate.getMonth() &&
      lastDate.getFullYear() === newDispDate.getFullYear()
    ) {
      setPrevEnabled(false);
    }
  };

  const goToNextMonth = () => {
    const newDispDate = new Date(
      dispDate.getFullYear(),
      dispDate.getMonth() + 1,
      1
    );
    setDispDate(newDispDate);

    if (
      currentDate.getMonth() === newDispDate.getMonth() &&
      currentDate.getFullYear() === newDispDate.getFullYear()
    ) {
      setNextEnabled(false);
    }
    setPrevEnabled(true);
  };



return (
  <Box
    sx={{
         m:{ xs: 2, md: 4 },
        borderRadius: 2,
      background:
        "linear-gradient(to bottom right,#0f172a,#111827,#1e293b)",
      p: { xs: 1.5, sm: 2, md: 4 },
    }}
  >
    <Paper
      elevation={0}
      sx={{
        borderRadius: {
          xs: 4,
          md: 6,
        },

        overflow: "hidden",

        background: alpha("#ffffff", 0.05),

        border: "1px solid rgba(255,255,255,0.08)",

        backdropFilter: "blur(12px)",
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          p: {
            xs: 2,
            sm: 3,
            md: 4,
          },

          background:
            "linear-gradient(135deg, rgba(59,130,246,0.25), rgba(168,85,247,0.18))",

          borderBottom:
            "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Stack
        
          sx={{direction:{xs:"column",md:"row"},justifyContent:"space-between",spacing:3}}
        >
          <Box>
            <Box sx={{display:"flex",alignItems:"center",justifyContent:"center",gap:2}}>
            <Typography
              sx={{
                fontSize: {
                  xs: "1.6rem",
                  sm: "2rem",
                  md: "2.6rem",
                },

                fontWeight: 800,

                color: "white",

                lineHeight: 1.1,
              }}
            >
              {habitName}
            </Typography>
 <Tooltip
            arrow
            title={
              <Box>
                <Typography variant="caption">Edit habit Log</Typography>
              </Box>
            }
          >
          <IconButton
            onClick={() => setDisplayCalendar(false)}
            size="large"
             sx={{":hover": {backgroundColor: "#93b8e36f"},color:"white"}}
          >
            <EditIcon />
          </IconButton>
          </Tooltip>
          </Box>
            <Typography
              sx={{
                mt: 1,
                mx:"auto",
                color: "rgba(255,255,255,0.75)",

                maxWidth: 700,

                fontSize: {
                  xs: "0.85rem",
                  sm: "0.95rem",
                  md: "1rem",
                },
              }}
            >
              {habitDesc}
            </Typography>
          </Box>

        
        </Stack>
      </Box>

      {/* QUESTION SECTION */}
      {displayCalendar &&
        todayStatus === "na" && (
          <Box
            sx={{
              py: {
                xs: 3,
                md: 5,
              },

              px: 2,

              display: "flex",

              justifyContent: "center",

              borderBottom:
                "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <HabitQuestion
              setTodayStatus={setTodayStatus}
              displayQues="Have you successfully completed today?"
            />
          </Box>
        )}

      {/* UPDATE SECTION */}
      {!displayCalendar && (
        <Box
          sx={{
            p: {
              xs: 2,
              md: 4,
            },
          }}
        >
          <UpdateHabitCalendar id={habitId} setTodayStatus={setTodayStatus} updateHabitLogs={setUpdatedLogs}/>
        </Box>
      )}

      {/* CALENDAR */}
      {displayCalendar &&
        todayStatus !== "na" && (
          <Box
            sx={{
              p: {
                xs: 1.5,
                sm: 2,
                md: 4,
              },
            }}
          >
            {/* NAVIGATION */}
            <Stack
              sx={{
                direction:"row",

                justifyContent:"space-between",
                alignItems:"center",

                spacing:2,
                mb: {
                  xs: 2,
                  md: 4,
                },

                flexWrap: "wrap",
              }}
            >
                <Box
                sx={{
                    display: "flex",
                    width: "100%",
                    alignItems: "center",
                    justifyContent:"space-between",
                    color: "primary.main",
                }}
                >
 <Button
                variant="contained"
                onClick={goToPreviousMonth}
                disabled={!prevEnabled}
                startIcon={
                  <ArrowBackIosNewRoundedIcon />
                }
                sx={{
                  borderRadius: 3,

                  textTransform: "none",
 ":disabled":{
                    color:"gray"
                  },                  fontWeight: 700,

                  px: {
                    xs: 1.5,
                    md: 2.5,
                  },

                  fontSize: {
                    xs: "0.7rem",
                    md: "0.9rem",
                  },
                }}
              >
                Previous
              </Button>

                <Chip
            icon={<CalendarMonthRoundedIcon />}
            label={dispDate.toLocaleString(
              "default",
              {
                month: "long",
                year: "numeric",
              }
            )}
            sx={{
              fontSize: {
                xs: "0.75rem",
                md: "0.95rem",
              },

              background:
                "linear-gradient(135deg,#3b82f6,#8b5cf6)",

              color: "white",

              fontWeight: 700,

              px: 1,

              "& .MuiChip-icon": {
                color: "white",
              },
            }}
          />
              <Button
                variant="contained"
                onClick={goToNextMonth}
                disabled={!nextEnabaled}
                endIcon={
                  <ArrowForwardIosRoundedIcon />
                }
                sx={{
                  borderRadius: 3,
                  ":disabled":{
                    color:"gray"
                  },
                  textTransform: "none",

                  fontWeight: 700,

                  px: {
                    xs: 1.5,
                    md: 2.5,
                  },

                  fontSize: {
                    xs: "0.7rem",
                    md: "0.9rem",
                  },
                }}
              >
                Next
              </Button>
                </Box>
             
            </Stack>

            {/* WEEK HEADER */}
            <Box
              sx={{
                display: "grid",

                gridTemplateColumns: {
                  xs: "repeat(7, minmax(40px, 1fr))",
                  sm: "repeat(7, minmax(55px, 1fr))",
                  md: "repeat(7, minmax(75px, 1fr))",
                  lg: "repeat(7, minmax(100px, 1fr))",
                },

                gap: {
                  xs: 0.5,
                  sm: 1,
                  md: 1.5,
                  lg: 2,
                },

                mb: 2,

                width: "100%",
              }}
            >
              {[
                "Sun",
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
              ].map((day) => (
                <Box
                  key={day}
                  sx={{
                    textAlign: "center",

                    py: {
                      xs: 0.7,
                      sm: 1,
                      md: 1.3,
                    },

                    borderRadius: {
                      xs: 1.5,
                      md: 3,
                    },

                    background:
                      "rgba(255,255,255,0.06)",

                    color: "white",

                    fontWeight: 700,

                    fontSize: {
                      xs: "0.65rem",
                      sm: "0.8rem",
                      md: "0.95rem",
                    },
                  }}
                >
                  {day}
                </Box>
              ))}
            </Box>

            {/* CALENDAR GRID */}
            <Box
              sx={{
                display: "grid",

                gridTemplateColumns: {
                  xs: "repeat(7, minmax(40px, 1fr))",
                  sm: "repeat(7, minmax(55px, 1fr))",
                  md: "repeat(7, minmax(75px, 1fr))",
                  lg: "repeat(7, minmax(100px, 1fr))",
                },

                gap: {
                  xs: 0.5,
                  sm: 1,
                  md: 1.5,
                  lg: 2,
                },

                justifyItems: "center",

                width: "100%",
              }}
            >
              {/* EMPTY CELLS */}
              {skipCells.map((_, index) => (
                <HabitCell
                  key={`skip-${index}`}
                  habitLog={undefined}
                />
              ))}

              {/* ACTUAL CELLS */}
              {filteredData.map((item) => (
                <HabitCell
                  key={item.date}
                  habitLog={item}
                />
              ))}
            </Box>
          </Box>
        )}
    </Paper>
  </Box>
);
}

export default MonthlyHabitLog2;