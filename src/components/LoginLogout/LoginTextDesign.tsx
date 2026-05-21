import { Box, Typography } from "@mui/material";

export default function LoginTextDesign() {
  return (
    <Box
      sx={{
        textAlign: "center",
        px: 2,
        py: { xs: 6, md: 10 },
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontWeight: 800,
          lineHeight: 1.2,
          color: "primary.main",
          fontSize: { xs: "2.2rem", sm: "3rem", md: "4rem" },
        }}
      >
        Change your
        <br />
         <span style={{ color: "secondary.main" ,fontFamily:"Roboto"}}>Life</span>
      </Typography>

      <Typography
        variant="h5"
        sx={{
          mt: 2,
          fontWeight: 600,
          color: "text.white",
          fontSize: { xs: "1.0rem", sm: "1.2rem", md: "1.5rem" },
        }}
      >
        Start your journey
        <br />
          <span style={{ color: "secondary.main" ,fontFamily:"Roboto"}}>Now!</span>
      </Typography>
    </Box>
  );
}