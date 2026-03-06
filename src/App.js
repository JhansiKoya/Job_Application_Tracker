import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import JobDetails from "./pages/JobDetails";
import InterviewSchedule from "./pages/InterviewSchedule";

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add" element={<AddJob />} />
        <Route path="/edit/:id" element={<AddJob />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/interviews" element={<InterviewSchedule />} />
      </Routes>

    </Router>
  );
}

export default App;