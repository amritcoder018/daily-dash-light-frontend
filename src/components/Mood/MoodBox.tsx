import './mood.css'
import type{Mood} from '../../types/DailyMood';

interface MoodBoxData {
  imgSrc:string,
  mood:Mood
}
interface MoodBoxProps{
  moodData:MoodBoxData,
  onSelect: (mood: Mood) => void;
}

function MoodBox({moodData,onSelect}:MoodBoxProps ) {
  return (
    <div className="Mood-Box-Container" onClick={()=>onSelect(moodData.mood)}>
      <img src={moodData.imgSrc} alt={moodData.mood+" image"} />
      <div className="Mood-Label">{moodData.mood}</div>
    </div>
  );
}
export default MoodBox;