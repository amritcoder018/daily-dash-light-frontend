import { Routes, Route, Navigate } from "react-router-dom";

import { Box } from "@mui/material";
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './components/Home/Home';
import SignInUp from './components/LoginLogout/SignInUp';
import AllHabitReports from './components/HabitReport/AllHabitReports';
import HabitFormWizard from "./components/Add-Update-Habit/HabitFormWizard";
import Article from "./components/Article/Article";
import Setting from "./components/Setting/Setting";

function App() {
 
 

  return (
  <>
  <Header/>
  <Box
  sx={{ minHeight: "100vh",
        backgroundImage: `url("https://images.unsplash.com/photo-1506126613408-eca07ce68773")`, // put image in public/
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed", // 🔥 key line
        position: "relative",}}
  >


   <Routes>
        {/* Redirect root */}
        <Route path="/" element={<Navigate to="/home" />} />

        {/* Home page */}
        <Route
          path="/home"
          element={
           <Home/>
          }
        />
      <Route path="/stats" element={<AllHabitReports />} />

      <Route path="/login" element={<SignInUp />} />
      <Route path="/add" element={<HabitFormWizard />} />
      <Route path="/article" element={<Article />} />
      <Route path="/setting" element={<Setting />} />

      </Routes>
        </Box>
  <Footer/>
  </>
  );
}
export default App;