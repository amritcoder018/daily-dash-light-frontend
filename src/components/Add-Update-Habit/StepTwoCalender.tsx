import { Box, Typography } from "@mui/material";

export default function StepTwoCalendar({
  habitId,
  startDate,
  relapseDates,
  setRelapseDates,
}: any) {
  const start = new Date(startDate);
  const today = new Date();

  const dates: string[] = [];

  for (
    let d = new Date(start);
    d <= today;
    d.setDate(d.getDate() + 1)
  ) {
    dates.push(d.toISOString().split("T")[0]);
  }

  const groupByMonth = (dates: string[]) => {
    return dates.reduce((acc: Record<string, string[]>, date) => {
      const key = date.slice(0, 7);
      if (!acc[key]) acc[key] = [];
      acc[key].push(date);
      return acc;
    }, {});
  };

  const grouped = groupByMonth(dates);

  const toggleDate = (date: string) => {
    if (relapseDates.includes(date)) {
      setRelapseDates(relapseDates.filter((d: string) => d !== date));
    } else {
      setRelapseDates([...relapseDates, date]);
    }
  };

  return (
    <Box sx={{ mt: 3 }}>
      {Object.entries(grouped).map(([month, days]) => (
        <Box key={month} sx={{ mb: 3 }}>
          {/* Month Header */}
          <Typography variant="h6" sx={{ mb: 1 }}>
            {new Date(month + "-01").toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </Typography>

          {/* Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: 1,
            }}
          >
            {days.map((date) => {
              const isRelapse = relapseDates.includes(date);

              return (
                <Box
                  key={date}
                  onClick={() => toggleDate(date)}
                  sx={{
                    p: 2,
                    textAlign: "center",
                    cursor: "pointer",
                    borderRadius: 1,
                    bgcolor: isRelapse ? "error.main" : "success.light",
                    color: "#fff",
                  }}
                >
                  {new Date(date).getDate()}
                </Box>
              );
            })}
          </Box>
        </Box>
      ))}
    </Box>
  );
}