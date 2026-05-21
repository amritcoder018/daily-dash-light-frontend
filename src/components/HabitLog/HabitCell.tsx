import { Tooltip, Typography, Box } from "@mui/material";
import type { HabitLog } from "../../types/HabitType";

function getColorFromValue(value: number | undefined): string {
  if (!value && value !== 0) {
    return `hsl(200, 70%, 50%)`;
  }

  const min = 0;
  const max = 21;

  const clamped = Math.max(min, Math.min(value, max));

  const ratio = (clamped - min) / (max - min);

  const hue = ratio * 120;

  return `hsl(${hue}, 70%, 50%)`;
}

function formatDate(input: string): string {
  const date = new Date(input);

  const day = String(date.getDate()).padStart(2, "0");

  const month = date.toLocaleString("en-US", {
    month: "short",
  });

  return `${day} ${month}`;
}

function isSameDate(d1: Date, d2: Date) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

type Prop = {
  habitLog: HabitLog | undefined;
};

function HabitCell({ habitLog }: Prop) {
  let outerBoxColor = {};

  let shouldColor = false;

  let streakDisp = "";

  let color: string | undefined = "";

  let dispDate = "";

  if (habitLog) {
    let today = false;

    if (habitLog.date) {
      if (
        isSameDate(
          new Date(),
          new Date(habitLog.date)
        )
      ) {
        today = true;
      }
    }

    shouldColor =
      typeof habitLog.currentStreakDay ===
      "number";

    if (today) {
      outerBoxColor = {
        backgroundColor: "white",
        border: "2px solid #2563eb",
        boxShadow:
          "0 0 12px rgba(37,99,235,0.5)",
      };
    } else {
      outerBoxColor = {
        backgroundColor: "white",
      };
    }

    color = shouldColor
      ? getColorFromValue(
          habitLog.currentStreakDay
        )
      : undefined;

    dispDate = habitLog.date
      ? formatDate(habitLog.date)
      : "";

    if (
      habitLog.currentStreakDay ||
      habitLog.currentStreakDay === 0
    ) {
      streakDisp =
        habitLog.currentStreakDay + "";
    }
  }

  return (
    <Tooltip
      arrow
      disableHoverListener={!habitLog}
      title={
        <Box>
          <Typography variant="caption">
            {`${habitLog?.dayCount} days since started`}
          </Typography>
        </Box>
      }
    >
      <Box
        sx={{
          ...outerBoxColor,

          borderRadius: {
            xs: "10px",
            md: "16px",
          },

          width: {
            xs: "30px",
            sm: "58px",
            md: "78px",
            lg: "100px",
          },

          height: {
            xs: "30px",
            sm: "58px",
            md: "78px",
            lg: "100px",
          },

          display: "flex",

          justifyContent: "center",

          alignItems: "center",

          flexDirection: "column",

          p: {
            xs: 0.5,
            md: 1,
          },

          cursor: habitLog
            ? "pointer"
            : "default",

          transition: "all 0.25s ease",

          "&:hover": {
            transform: habitLog
              ? "translateY(-2px)"
              : "none",

            boxShadow: habitLog
              ? "0 8px 20px rgba(0,0,0,0.15)"
              : "none",
          },
        }}
      >
        {/* STREAK CIRCLE */}
        <Box
          sx={{
            width: {
              xs: "20px",
              sm: "28px",
              md: "40px",
              lg: "52px",
            },

            height: {
              xs: "20px",
              sm: "28px",
              md: "40px",
              lg: "52px",
            },

            borderRadius: "50%",

            display: "flex",

            justifyContent: "center",

            alignItems: "center",

            backgroundColor: shouldColor
              ? color
              : "#2552ab00",

            color: "white",

            fontWeight: 800,

            fontSize: {
              xs: "0.55rem",
              sm: "0.7rem",
              md: "0.9rem",
              lg: "1rem",
            },

            transition: "all 0.25s ease",
          }}
        >
          {streakDisp}
        </Box>

        {/* DATE */}
        <Typography
          sx={{
            mt: {
              xs: 0.4,
              md: 0.8,
            },

            fontSize: {
              xs: "0.45rem",
              sm: "0.6rem",
              md: "0.75rem",
              lg: "0.85rem",
            },

            fontWeight: 600,

            color: "#374151",

            textAlign: "center",

            lineHeight: 1.1,
          }}
        >
          {dispDate}
        </Typography>
      </Box>
    </Tooltip>
  );
}

export default HabitCell;