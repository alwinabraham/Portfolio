import { useState } from 'react'
import './Calculator.css'

function Calculator() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForNewValue, setWaitingForNewValue] = useState(false)

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num))
      setWaitingForNewValue(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.')
      setWaitingForNewValue(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForNewValue(true)
    setOperation(nextOperation)
  }

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return secondValue !== 0 ? firstValue / secondValue : 0
      case '=':
        return secondValue
      default:
        return secondValue
    }
  }

  const calculateResult = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForNewValue(true)
    }
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForNewValue(false)
  }

  const clearEntry = () => {
    setDisplay('0')
  }

  const backspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }

  const percentage = () => {
    setDisplay(String(parseFloat(display) / 100))
  }

  const squareRoot = () => {
    const value = parseFloat(display)
    if (value >= 0) {
      setDisplay(String(Math.sqrt(value)))
    }
  }

  const reciprocal = () => {
    const value = parseFloat(display)
    if (value !== 0) {
      setDisplay(String(1 / value))
    }
  }

  const toggleSign = () => {
    if (display !== '0') {
      setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display)
    }
  }

  const memory = {
    value: 0,
    clear: () => { memory.value = 0 },
    recall: () => setDisplay(String(memory.value)),
    add: () => { memory.value += parseFloat(display) },
    subtract: () => { memory.value -= parseFloat(display) },
    store: () => { memory.value = parseFloat(display) }
  }

  return (
    <div className="calculator-app">
      <div className="calculator-display">
        <div className="calculator-screen">
          {display}
        </div>
      </div>

      <div className="calculator-buttons">
        {/* Memory buttons */}
        <div className="button-row">
          <button className="calc-button memory" onClick={memory.clear}>MC</button>
          <button className="calc-button memory" onClick={memory.recall}>MR</button>
          <button className="calc-button memory" onClick={memory.add}>M+</button>
          <button className="calc-button memory" onClick={memory.subtract}>M-</button>
          <button className="calc-button memory" onClick={memory.store}>MS</button>
        </div>

        {/* Function buttons */}
        <div className="button-row">
          <button className="calc-button function" onClick={clear}>C</button>
          <button className="calc-button function" onClick={clearEntry}>CE</button>
          <button className="calc-button function" onClick={backspace}>←</button>
          <button className="calc-button function" onClick={percentage}>%</button>
        </div>

        {/* Number and operation buttons */}
        <div className="button-row">
          <button className="calc-button function" onClick={reciprocal}>1/x</button>
          <button className="calc-button function" onClick={squareRoot}>√</button>
          <button className="calc-button function" onClick={toggleSign}>+/-</button>
          <button className="calc-button operator" onClick={() => performOperation('÷')}>÷</button>
        </div>

        <div className="button-row">
          <button className="calc-button number" onClick={() => inputNumber(7)}>7</button>
          <button className="calc-button number" onClick={() => inputNumber(8)}>8</button>
          <button className="calc-button number" onClick={() => inputNumber(9)}>9</button>
          <button className="calc-button operator" onClick={() => performOperation('×')}>×</button>
        </div>

        <div className="button-row">
          <button className="calc-button number" onClick={() => inputNumber(4)}>4</button>
          <button className="calc-button number" onClick={() => inputNumber(5)}>5</button>
          <button className="calc-button number" onClick={() => inputNumber(6)}>6</button>
          <button className="calc-button operator" onClick={() => performOperation('-')}>-</button>
        </div>

        <div className="button-row">
          <button className="calc-button number" onClick={() => inputNumber(1)}>1</button>
          <button className="calc-button number" onClick={() => inputNumber(2)}>2</button>
          <button className="calc-button number" onClick={() => inputNumber(3)}>3</button>
          <button className="calc-button operator" onClick={() => performOperation('+')}>+</button>
        </div>

        <div className="button-row">
          <button className="calc-button number zero" onClick={() => inputNumber(0)}>0</button>
          <button className="calc-button number" onClick={inputDecimal}>.</button>
          <button className="calc-button operator equals" onClick={calculateResult}>=</button>
        </div>
      </div>

      <div className="calculator-status">
        <span>Calculator</span>
        <span>{operation ? operation : 'Ready'}</span>
      </div>
    </div>
  )
}

export default Calculator
