import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import MoodScore from "./MoodScore";
import type { Mood } from "../../types/DailyMood";
import { Tooltip } from "@mui/material";

interface MoodBoxData {
  imgSrc: string;
  mood: Mood;
}

interface TodayMood {
  moodData: MoodBoxData;
  allowSelection: (editEnabled: boolean) => void;
}

export default function LogTodayMood({ moodData, allowSelection }: TodayMood) {
  return (
    <Card
      sx={{
        maxWidth: { xs: "100%", sm: 400 },
        mx: {xs: 2, sm: "auto" },
        mt: 3,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardContent>
        {/* Top Row */}
        <Box
        sx={{display:"flex",alignItems:"center",justifyContent:"space-between",wrap:"wrap",gap:1}}
        >
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "1.25rem", sm: "1.25rem" },
              fontWeight: 500,
            }}
          >
            Today you are feeling {moodData.mood}
          </Typography>
 <Tooltip
            arrow
            title={
              <Box>
                <Typography variant="caption">Edit Today Mood</Typography>
              </Box>
            }
          >
          <IconButton
            onClick={() => allowSelection(true)}
            size="small"
            sx={{color:"primary.main"}}
          >
            <EditIcon />
          </IconButton>
          </Tooltip>
        </Box>

        {/* Image + Score */}
        <Box
          sx={{display:"flex",flexDirection:{ xs: "column", sm: "row" }, alignItems:"center",justifyContent:"space-between",mt:2,gap:2}}
        >
          <Box
            component="img"
            src={moodData.imgSrc}
            alt={moodData.mood + " image"}
            sx={{
              width: { xs: 80, sm: 100 },
              height: { xs: 80, sm: 100 },
              objectFit: "contain",
            }}
          />

          <MoodScore todayMoodData={moodData.mood} />
        </Box>
      </CardContent>
    </Card>
  );
}