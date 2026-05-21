import { useState } from "react";
import { Box, Button, Step, StepLabel, Stepper } from "@mui/material";
import type{ HabitLog,Habit } from "../../types/HabitType";
import { HabitStatus,Priority } from "../../types/HabitType";
import StepOneForm from "./StrepOneForm";
import StepTwoCalendar from "./StepTwoCalender";
import { useApp } from "../../Context/AppContext";
import { useNavigate } from "react-router-dom";

const steps = ["Habit Details", "Mark Relapse"];

export default function HabitFormWizard() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const {state} = useApp();

  const [formData, setFormData] = useState({
    name: "",
    desc: "",
    startDate: "",
    priority: Priority.MEDIUM,
  });

  const [relapseDates, setRelapseDates] = useState<string[]>([]);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const generateHabitLogs = ():Habit => {
    const today = new Date();
    const start = new Date(formData.startDate);

    const logs: HabitLog[] = [];
    let dayCount = 0;
    let streak = 0;
 const newHabit:Habit={
        id:crypto.randomUUID(),
        name:formData.name,
        desc:formData.desc,
        priority:formData.priority,
        userId:state.auth.user?.email||"",
      };
    for (
      let d = new Date(start);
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
        habitLogId: newHabit.id+"-"+dateStr,
        date: dateStr,
        status: isRelapse ? HabitStatus.RELAPSE : HabitStatus.DONE,
        currentStreakDay: streak,
        dayCount
      });

    
    }

    return {...newHabit,habitLogs:logs};
  };
const postNewHabitData=async (newHabit:Habit)=>{
      try {
        const response = await fetch(`http://localhost:3000/habits`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newHabit),
        });
        if (!response.ok) {
          throw new Error("Failed to post habit data");
        } else {
          const data = await response.json();
          console.log("Posted sign-up data:", data);
          return data;
        }
      } catch (error) {
        console.error("Error posting sign-up data:", error);
      }
    };
  

  const handleSubmit = () => {
    const result = generateHabitLogs();
    postNewHabitData(result);
    navigate("/home");
  };

  return (
    <Box sx={{ marginTop: 3, maxWidth: 600, mx: "auto",border: "1px solid #ccc",backgroundColor: "#f9f9f9", p: 3, borderRadius: 2 }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {activeStep === 0 && (
        <StepOneForm
          formData={formData}
          setFormData={setFormData}
          onNext={handleNext}
        />
      )}

      {activeStep === 1 && (
        <StepTwoCalendar
          startDate={formData.startDate}
          relapseDates={relapseDates}
          setRelapseDates={setRelapseDates}
        />
      )}

      <Box sx={{mt:2}}>
        {activeStep > 0 && <Button onClick={handleBack}>Back</Button>}
        {activeStep === 1 && (
          <Button variant="contained" onClick={handleSubmit}>
            Submit
          </Button>
        )}
      </Box>
    </Box>
  );
}