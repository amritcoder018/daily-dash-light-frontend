import MoodSelection from './MoodSelection';
import LogTodayMood from './LogTodayMood';
import type{Mood,MoodLog} from '../../types/DailyMood';
import { useEffect, useState } from 'react';
import { useFetch } from '../../hook/useFetch';
import { useApp } from '../../Context/AppContext';

interface MoodBoxData {
  imgSrc:string,
  mood:Mood
}
 const happy:MoodBoxData={
 imgSrc:"happy.png",
 mood:'happy'
 }
 const sad:MoodBoxData={
  imgSrc:"sad.png",
  mood:'sad'
 }
  const motivated:MoodBoxData={
  imgSrc:"motivated.png",
  mood:'motivated'
 }
  const tired:MoodBoxData={
  imgSrc:"tired.png",
  mood:'tired'
 }
  
   const moodList:MoodBoxData[]=[motivated,tired,sad,happy];
export default function MoodContainer(){
  const {state}=useApp();
  const url="http://localhost:3001/mood?userId="+state.auth.user?.email;
  const {data}=useFetch<MoodLog[]>("http://localhost:3001/mood?userId="+state.auth.user?.email);
    const [todayMoodData,setTodayMoodData]=useState<MoodBoxData>({imgSrc:"",mood:"na"});
    useEffect(()=>{
      if(data){
        const today = new Date().toISOString().split("T")[0];
        const todayMoodLog=data.find((log)=>log.date===today);
        if(todayMoodLog){
          const matchedMood=moodList.find(moodData=>moodData.mood===todayMoodLog.mood);
          if(matchedMood){
            setTodayMoodData(matchedMood);
            setEditMoodEnabled(false);
          }}
      }},[data]);
async function postMood(payload: MoodLog) {
  try {
    const response = await fetch("http://localhost:3001/mood", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();
    
    return data;

  } catch (error) {
    console.error("Error posting mood:", error);
    throw error;
  }
}
async function updateMood(id:string,mood:string) {
  try {
    const response = await fetch(`http://localhost:3001/mood/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mood:mood }),
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = await response.json();
    
    return data;

  } catch (error) {
    console.error("Error posting mood:", error);
    throw error;
  }
}
  function onSelect(mood:string){
     const today=new Date().toISOString().split("T")[0];
     const todayMoodLog:MoodLog|undefined=data?.find (log=>log.date===today);
     const todaymood:MoodBoxData|undefined=moodList.find(moodData=>moodData.mood===mood);
     if(!todayMoodLog){
     const payload:MoodLog={
      date:today,
      mood:mood,
      userId:state.auth.user?.email??""
     }
      postMood(payload);
    }else{
      updateMood(todayMoodLog.id?todayMoodLog.id:"",mood);
    }
      if(todaymood)
     {
        setTodayMoodData(todaymood);
     setEditMoodEnabled(false);
     }
   }
   const [editMoodEnabled,setEditMoodEnabled]=useState(true);
    return (editMoodEnabled ? (
          <MoodSelection onSelect={onSelect} moodLogData={moodList} />
        ) : (
          todayMoodData && (
            <LogTodayMood
              moodData={todayMoodData}
              allowSelection={setEditMoodEnabled}
            />
          )
        ));
}