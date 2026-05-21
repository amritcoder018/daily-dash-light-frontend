import {
  Container,
  Grid,
  Typography,
} from "@mui/material";
import MoodBox from "./MoodBox";
import type{Mood} from '../../types/DailyMood';

interface MoodBoxData {
  imgSrc: string;
  mood: Mood;
}

interface MoodSelectionProps {
  moodLogData: MoodBoxData[];
  onSelect: (mood: Mood) => void;
}

export default function MoodSelection({
  moodLogData,
  onSelect,
}: MoodSelectionProps) {


  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      
      {/* Title */}
      <Typography
        variant="h6"
        sx={{
          mb: 3,
          fontWeight: 600,
          fontSize: { xs: "1.25rem", sm: "1.5rem" },
          textAlign:"center",
          color: "white"
         
        }}
      >
        Select your Today's Mood
      </Typography>

      {/* Grid Layout */}
      <Grid container spacing={2}>
        {moodLogData.map((moodData) => (
          <Grid
            key={moodData.mood}
            sx={{xs:6,sm:4 }}
          >
            
              <MoodBox moodData={moodData} onSelect={onSelect} />
          </Grid>
        ))}
      </Grid>
      
    </Container>
  );
}