// src/pages/CalculatorPage.jsx
import React from "react";
import Calculator from "../components/Calculator.jsx";

function CalculatorPage() {
  return (
    <div className="page-content">
      <h2>Let's do some math!</h2>
      <div className="calculator-container">
        <Calculator />
      </div>
    </div>
  );
}

export default CalculatorPage;
