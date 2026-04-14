import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import WorkshopList from "./pages/WorkshopList";

function App() {
  return <WorkshopList />;
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workshops" element={<WorkshopList />} />
      </Routes>
    </Router>
  ;
}
export default App;
