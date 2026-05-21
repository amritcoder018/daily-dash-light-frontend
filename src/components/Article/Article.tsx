import { Box, Typography } from "@mui/material";

export default function Article() {
  return (
    <Box
      sx={{
        maxWidth: 700,
        mx: "auto",
        mt: 4,
        px: 2,
      }}
    >
      <Typography variant="h3" sx={{ color: "white", fontWeight: 700, mb: 2 }}>
        Why We Need to Build New Healthy Habits
      </Typography>

      <Typography variant="body1" sx={{ mb: 2 ,color:"white"}}>
        Our daily habits shape our lives more than occasional actions. The small
        things we do consistently—whether good or bad—gradually define our
        physical health, mental clarity, and overall direction in life. Building
        new healthy habits is not about sudden transformation, but about steady
        improvement over time.
      </Typography>

      <Typography variant="body1" sx={{ mb: 2 ,color:"white"}}>
        Healthy habits help reduce stress, improve focus, and create a sense of
        control in a fast-paced world. Whether it’s regular exercise, mindful
        breathing, or disciplined work routines, these habits strengthen both
        the body and mind.
      </Typography>

      <Typography variant="body1" sx={{ mb: 2 ,color:"white"}}>
        More importantly, habits reduce the need for constant decision-making.
        When positive actions become automatic, we save energy and avoid
        distractions. This allows us to stay consistent even on difficult days.
      </Typography>

      <Typography variant="body1" sx={{ mb: 2 ,color:"white"}}>
        In the long run, success is not built on motivation alone, but on
        disciplined habits. By building small, healthy routines today, we create
        a stronger, more focused version of ourselves for the future.
      </Typography>
    </Box>
  );
}