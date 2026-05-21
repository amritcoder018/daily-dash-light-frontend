import { useEffect, useState } from "react";
import { useApp } from "../../Context/AppContext";
type Mood = "happy" | "sad" | "motivated" | "tired"|"na";

type MoodLog = {
  id?: number;
  date: string;
  mood: Mood;
};

// 🔥 mood scoring
const moodScoreMap: Record<Mood, number> = {
  tired: 3,
  sad: 2,
  happy: 7,
  motivated: 10,
  na:0
};
type prop={
    todayMoodData:Mood;
}

export default function MoodScore({todayMoodData}:prop) {
  const [avg, setAvg] = useState<number | null>(null);
  const {state}=useApp();
  useEffect(() => {
    fetch(`http://localhost:3001/mood?userId=${state.auth.user?.email}`)
      .then(res => res.json())
      .then((result: MoodLog[]) => {

        const last7Days = getLast7DaysData(result,todayMoodData);
        const average = calculateAverage(last7Days,todayMoodData);

        setAvg(average);
      })
      .catch(err => console.error(err));
  }, [todayMoodData]);

  return (
    <div style={styles.container}>
      <h2>🧠 Weekly Mood Score</h2>
      <div style={styles.score}>
        {avg !== null ? avg.toFixed(2)+"/10" : "Loading..."}
      </div>
      <p style={styles.label}>
        {getMoodLabel(avg)}
      </p>
    </div>
  );
}

// 🔥 Filter last 7 days
function getLast7DaysData(data: MoodLog[],todayMoodData:Mood) {
  const today = new Date();
 

  return data.filter(item => {
    const d = new Date(item.date);
    const diff = (today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
    return diff <=7;
  });
}

// 🔥 Average calc
function calculateAverage(
  data: MoodLog[],
  todayMoodData: Mood
) {
  

  let total = data.reduce(
    (sum, item) => sum + moodScoreMap[item.mood],
    0
  );
  const todayMoodScore=moodScoreMap[todayMoodData];
  if(todayMoodScore){
  total += moodScoreMap[todayMoodData];
  return total/(data.length+1);
  }
 

  return total / (data.length + 1); // ✅ FIX
}

// 🔥 Label (UX improvement)
function getMoodLabel(avg: number | null) {
  if (avg === null) return "";

  if (avg >= 3.5) return "🔥 Highly Motivated";
  if (avg >= 2.5) return "🙂 Positive";
  if (avg >= 1.5) return "😐 Neutral";
  return "⚠️ Low Energy";
}

// 🎨 simple styling
const styles = {
  container: {
    padding: "20px",
    borderRadius: "15px",
    background: "linear-gradient(135deg, #e547fa, #fad0c4)",
    textAlign: "center" as const,
    width: "250px",
  },
  score: {
    fontSize: "40px",
    fontWeight: "bold",
    color:"#330939"
  },
  label: {
    backgroundColor:"#330939",
    borderRadius:"10px",
    fontSize:"20px",
    marginTop: "15px",
    fontWeight: "bold",
    color:"white",
    padding:"5px"
  },
};