import { Box } from "@mui/material";
import AllHabitLog from "../HabitLog/AllHabitLog";
import MoodContainer from "../Mood/MoodContainer";
import Article from "../Article/Article";
import {useApp} from "../../Context/AppContext";
import SearchBox from "../Search/SearchBox";
import { useState } from "react";
export default function Home() {
  const {state,dispatch} = useApp();
  const [searchTerm, setSearchTerm] = useState("");
 function onSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchTerm(e.target.value);
    dispatch({type:"SEARCH_BY_TITLE",payload:e.target.value});
  }

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100%",
      }}

    >
      {/* Optional overlay for readability */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.4)", // dark overlay
          zIndex: 0,
        }}
      />

      {!state.auth.user ? <Article /> :
      <Box sx={{ position: "relative", zIndex: 1, pb: 4 }}>
        <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          my:1,
          mx:"auto",
          width: {xs:"80%",sm:"60%",md:"40%"}
        }}
        >
<SearchBox searchValue={searchTerm} onSearchChange={onSearchChange} />
        </Box>
        <MoodContainer />
        <AllHabitLog />
      </Box>}
    </Box>
  );
}