import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import WorkshopList from "./pages/WorkshopList";
import ProposeWorkshop from './pages/ProposeWorkshop';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workshops" element={<WorkshopList />} />
        <Route path="/propose" element={<ProposeWorkshop />} />
        <Route path="/workshop-types" element={<WorkshopTypeList />} />
      </Routes>
    </Router>
  );
}

export default App;
