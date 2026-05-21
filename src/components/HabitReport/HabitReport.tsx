import React, { useMemo } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import InsightsIcon from "@mui/icons-material/Insights";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import FlagIcon from "@mui/icons-material/Flag";
import type{ Habit } from "../../types/HabitType";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

export enum HabitStatus {
  DONE = "DONE",
  RELAPSE = "RELAPSE",
}

export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
}



interface HabitReportProps {
  habit: Habit;
}

const COLORS = ["#4caf50", "#f44336"];

const HabitReport: React.FC<HabitReportProps> = ({ habit }) => {

  const logs = useMemo(() => {
    return [...(habit.habitLogs || [])].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [habit]);

  const totalDays = logs.length;

  const doneDays = logs.filter(
    (log) => log.status === HabitStatus.DONE
  ).length;

  const relapseDays = logs.filter(
    (log) => log.status === HabitStatus.RELAPSE
  ).length;

  const successRate =
    totalDays > 0 ? Math.round((doneDays / totalDays) * 100) : 0;

  const longestStreak = Math.max(
    ...logs.map((l) => l.currentStreakDay),
    0
  );

  const currentStreak =
    logs.length > 0 ? logs[logs.length - 1].currentStreakDay : 0;

  const sevenDayStreak = longestStreak >= 7;
  const tenDayStreak = longestStreak >= 10;
  const twentyOneDayStreak = longestStreak >= 21;
  const monthStreak = longestStreak >= 30;

  const consistencyScore = Math.min(
    100,
    Math.round(successRate * 0.7 + longestStreak * 1.2)
  );

  const performanceLevel =
    consistencyScore >= 85
      ? "Elite"
      : consistencyScore >= 70
      ? "Excellent"
      : consistencyScore >= 55
      ? "Good"
      : consistencyScore >= 40
      ? "Average"
      : "Needs Improvement";

  const progressChartData = logs.map((log) => ({
    date: log.date.slice(5),
    streak: log.currentStreakDay,
    progress: log.status === HabitStatus.DONE ? 100 : 0,
  }));

  const pieData = [
    {
      name: "Done",
      value: doneDays,
    },
    {
      name: "Relapse",
      value: relapseDays,
    },
  ];

  const getPriorityColor = () => {
    switch (habit.priority) {
      case Priority.HIGH:
        return "error";
      case Priority.MEDIUM:
        return "warning";
      default:
        return "success";
    }
  };

  const achievements = [
    {
      title: "7 Day Warrior",
      achieved: sevenDayStreak,
    },
    {
      title: "10 Day Discipline",
      achieved: tenDayStreak,
    },
    {
      title: "21 Day Transformation",
      achieved: twentyOneDayStreak,
    },
    {
      title: "1 Month Master",
      achieved: monthStreak,
    },
  ];

  return (
    <Box
      sx={{
        m:{ xs: 2, md: 4 },
        borderRadius: 2,
        p: { xs: 2, md: 4 },
        background:
          "linear-gradient(to bottom right, #0f172a, #111827, #1e293b)",
        minHeight: "100vh",
      }}
    >
      <Grid container spacing={3}>
        {/* HEADER */}
        <Grid size={{ xs: 12 }}>
          <Card
            sx={{
              borderRadius: 5,
              background:
                "linear-gradient(135deg, rgba(59,130,246,0.18), rgba(168,85,247,0.18))",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "white",
            }}
          >
            <CardContent>
              <Stack
                sx={{direction:{ xs: "column", md: "row" },spacing:3,alignItems:{ xs: "flex-start", md: "center" },justifyContent:"space-between"}}
              >
                <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {habit.name}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      mt: 1,
                      color: "rgba(255,255,255,0.75)",
                      maxWidth: 700,
                    }}
                  >
                    {habit.desc}
                  </Typography>

                  <Stack 
                  sx={{direction: "row",spacing:2,mt:2,gap:2,flexWrap:"wrap"}}>
                    <Chip
                      icon={<FlagIcon />}
                      label={`${habit.priority} PRIORITY`}
                      color={getPriorityColor()}
                    />

                    <Chip
                      label={`${performanceLevel}`}
                      sx={{
                        background: "#ffffff22",
                        color: "white",
                      }}
                    />
                  </Stack>
                </Box>

                {/* BADGE IMAGE SECTION */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    flexWrap: "wrap",
                    justifyContent: "center",
                    mt:2
                  }}
                >
                  {achievements.map((item) => (
                    <Box
                      key={item.title}
                      sx={{
                        textAlign: "center",
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 70,
                          height: 70,
                          margin: "auto",
                          bgcolor: item.achieved
                            ? "#f59e0b"
                            : "#374151",
                          boxShadow: item.achieved
                            ? "0 0 20px rgba(245,158,11,0.5)"
                            : "none",
                        }}
                      >
                        <EmojiEventsIcon fontSize="large" />
                      </Avatar>

                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          mt: 1,
                          color: item.achieved
                            ? "#facc15"
                            : "rgba(255,255,255,0.5)",
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* SCORE CARD */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card
            sx={{
              borderRadius: 5,
              height: "100%",
              background: "#111827",
              color: "white",
            }}
          >
            <CardContent>
              <Stack spacing={2}>
                <Typography variant="h6">
                  Consistency Score
                </Typography>

                <Typography
                  variant="h2"
                  sx={{ fontWeight: 800 ,color: "#4ade80"}}
                >
                  {consistencyScore}
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={consistencyScore}
                  sx={{
                    height: 12,
                    borderRadius: 10,
                  }}
                />

                <Typography color="rgba(255,255,255,0.7)">
                  Based on completion rate, streak strength,
                  and overall consistency.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* QUICK STATS */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Grid container spacing={2}>
            {[
              {
                title: "Current Streak",
                value: currentStreak,
                icon: <WhatshotIcon />,
              },
              {
                title: "Longest Streak",
                value: longestStreak,
                icon: <EmojiEventsIcon />,
              },
              {
                title: "Completed Days",
                value: doneDays,
                icon: <CheckCircleIcon />,
              },
              {
                title: "Relapse Days",
                value: relapseDays,
                icon: <CancelIcon />,
              },
            ].map((item) => (
              <Grid size={{ xs: 6, md: 3 }} key={item.title}>
                <Card
                  sx={{
                    borderRadius: 5,
                    background: "#111827",
                    color: "white",
                    height: "100%",
                  }}
                >
                  <CardContent>
                    <Stack spacing={1}>
                      <Avatar
                        sx={{
                          bgcolor: "#2563eb33",
                          color: "#60a5fa",
                        }}
                      >
                        {item.icon}
                      </Avatar>

                      <Typography
                        variant="body2"
                        color="rgba(255,255,255,0.7)"
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 700 }}
                      >
                        {item.value}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* STREAK GRAPH */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card
            sx={{
              borderRadius: 5,
              background: "#111827",
              color: "white",
            }}
          >
            <CardContent>
              <Stack
                
                sx={{direction:"row",alignItems:"center",spacing:1,mb:2}}
              >
                <InsightsIcon />
                <Typography variant="h6">
                  Streak Progress Trend
                </Typography>
              </Stack>

              <Box sx={{ height: 350 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressChartData}>
                    <defs>
                      <linearGradient
                        id="colorStreak"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#4ade80"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#4ade80"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />

                    <Area
                      type="monotone"
                      dataKey="streak"
                      stroke="#4ade80"
                      fillOpacity={1}
                      fill="url(#colorStreak)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* PIE CHART */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card
            sx={{
              borderRadius: 5,
              background: "#111827",
              color: "white",
              height: "100%",
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Completion Distribution
              </Typography>

              <Box sx={{ height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      outerRadius={100}
                      label
                    >
                      {pieData.map((_, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* PERFORMANCE INSIGHTS */}
        <Grid size={{ xs: 12 }}>
          <Card
            sx={{
              borderRadius: 5,
              background: "#111827",
              color: "white",
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Performance Insights
              </Typography>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Typography
                    variant="body2"
                    color="rgba(255,255,255,0.6)"
                  >
                    Success Rate
                  </Typography>

                  <Typography
                    variant="h3"
                    sx={{fontWeight:700,color:"#4ade80"}}
                  >
                    {successRate}%
                  </Typography>

                  <Divider
                    sx={{
                      my: 2,
                      borderColor: "#ffffff15",
                    }}
                  />

                  <Typography variant="body2">
                    {successRate >= 80
                      ? "Excellent consistency. Your habit is becoming deeply reinforced."
                      : successRate >= 60
                      ? "Good progress, but occasional inconsistency is slowing momentum."
                      : "Your habit still depends heavily on motivation instead of automatic behavior."}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                  <Typography
                    variant="body2"
                    color="rgba(255,255,255,0.6)"
                  >
                    Habit Stability
                  </Typography>

                  <Typography
                    variant="h3"
                    sx={{fontWeight:700,color:"#60a5fa"}}
                  >
                    {longestStreak >= 30
                      ? "Strong"
                      : longestStreak >= 14
                      ? "Stable"
                      : "Fragile"}
                  </Typography>

                  <Divider
                    sx={{
                      my: 2,
                      borderColor: "#ffffff15",
                    }}
                  />

                  <Typography variant="body2">
                    Long streaks indicate stronger neural pattern
                    reinforcement and reduced relapse probability.
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                  <Typography
                    variant="body2"
                    color="rgba(255,255,255,0.6)"
                  >
                    Recovery Ability
                  </Typography>

                  <Typography
                    variant="h3"
                    sx={{ fontWeight: 700, color: "#facc15" }}
                  >
                    {relapseDays <= 2
                      ? "Excellent"
                      : relapseDays <= 5
                      ? "Good"
                      : "Weak"}
                  </Typography>

                  <Divider
                    sx={{
                      my: 2,
                      borderColor: "#ffffff15",
                    }}
                  />

                  <Typography variant="body2">
                    Recovery speed after relapse is one of the
                    biggest predictors of long-term success.
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* DAILY PERFORMANCE LINE */}
        <Grid size={{ xs: 12 }}>
          <Card
            sx={{
              borderRadius: 5,
              background: "#111827",
              color: "white",
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{mb:3}}>
                Daily Completion Activity
              </Typography>

              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="progress"
                      stroke="#60a5fa"
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default HabitReport;