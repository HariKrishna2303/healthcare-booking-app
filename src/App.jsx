//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import { Route, BrowserRouter, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import DoctorProfile from "./components/DoctorProfile";
import Appointment from "./components/Appointment";
import "./App.css";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<LandingPage />} />
        <Route path="/doctors/:id" element={<DoctorProfile />} />
        <Route path="/appointment" element={<Appointment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
