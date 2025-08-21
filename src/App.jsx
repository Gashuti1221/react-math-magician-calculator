// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./webpage/Navbar.jsx";
import Home from "./pages/Home.jsx";
import CalculatorPage from "./pages/CalculatorPage.jsx";
import QuotePage from "./pages/QuotePage.jsx";
import Calculator from './components/Calculator.jsx';
import Quote from './components/Quote.jsx';
import calculate from "./logic/calculate.js";
import operate from "./logic/operate.js";
import './App.css';

// Optional: If you want a combined page with both Calculator and Quote
function CalculatorQuotePage() {
  return (
    <div className="main-container">
      <Calculator />
      <Quote />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/quote" element={<QuotePage />} />
          {/* Optional combined route */}
          <Route path="/calc-quote" element={<CalculatorQuotePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

