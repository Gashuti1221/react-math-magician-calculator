import React, { useState } from "react";
import calculate from "../logic/calculate.js";
import "./Calculator.css";

const Button = ({ children, onClick, className }) => {
  return (
    <button className={`btn ${className || ""}`} onClick={() => onClick(children)}>
      {children}
    </button>
  );
};

const Calculator = () => {
  const [calcState, setCalcState] = useState({
    total: null,
    next: null,
    operation: null,
  });

  const handleClick = (buttonName) => {
    const newState = calculate(calcState, buttonName);
    setCalcState(newState);
  };

  const { total, next } = calcState;

  return (
    <div className="calculator">
      <div className="display">{next || total || "0"}</div>

      <div className="buttons">
        <Button onClick={handleClick}>AC</Button>
        <Button onClick={handleClick}>+/-</Button>
        <Button onClick={handleClick}>%</Button>
        <Button className="orange" onClick={handleClick}>÷</Button>

        <Button onClick={handleClick}>7</Button>
        <Button onClick={handleClick}>8</Button>
        <Button onClick={handleClick}>9</Button>
        <Button className="orange" onClick={handleClick}>x</Button>

        <Button onClick={handleClick}>4</Button>
        <Button onClick={handleClick}>5</Button>
        <Button onClick={handleClick}>6</Button>
        <Button className="orange" onClick={handleClick}>-</Button>

        <Button onClick={handleClick}>1</Button>
        <Button onClick={handleClick}>2</Button>
        <Button onClick={handleClick}>3</Button>
        <Button className="orange" onClick={handleClick}>+</Button>

        <Button className="zero" onClick={handleClick}>0</Button>
        <Button onClick={handleClick}>.</Button>
        <Button className="orange" onClick={handleClick}>=</Button>
      </div>
    </div>
  );
};

export default Calculator;
