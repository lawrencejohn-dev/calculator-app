import React from "react"
import styles from "./calculator.module.css"

function Calculator() {
    const [display, setDisplay] = React.useState('')
    const [firstNumber, setFirstNumber] = React.useState(null)
    const [operator, setOperator] = React.useState('')
    const [expression, setExpression] = React.useState('')
    const [hasCalculated, setHasCalculated] = React.useState(false)
    const [pendingExpression, setPendingExpression] = React.useState('')

    function calculatePair(leftNumber, symbol, rightNumber) {
        if(symbol === '+') {
            return leftNumber + rightNumber
        }

        if(symbol === '−') {
            return leftNumber - rightNumber
        }

        if(symbol === '×') {
            return leftNumber * rightNumber
        }

        if(symbol === '÷') {
            return leftNumber / rightNumber
        }

        return null
    }

    function chooseOperator(symbol) {
        const typedNumber = Number(display || '0')

        if(firstNumber === null) {
            setFirstNumber(typedNumber)
            setPendingExpression(`${formatNumber(String(typedNumber))} ${symbol}`)
        } else if(display !== '') {
            const runningAnswer = calculatePair(firstNumber, operator, typedNumber)

            setFirstNumber(runningAnswer)
            setPendingExpression(`${pendingExpression} ${formatNumber(display)} ${symbol}`)
        } else {
            setPendingExpression(`${formatNumber(String(firstNumber))} ${symbol}`)
        }

        setOperator(symbol)
        setDisplay('')
        setExpression('')
        setHasCalculated(false)
    }

    function addDecimal() {
        if(hasCalculated) {
            setDisplay('0.')
            setExpression('')
            setHasCalculated(false)
            return
        }

        if(display.includes('.')) {
            return
        }

        if(display === '') {
            setDisplay('0.')
        } else {
            setDisplay(display + '.')
        }
    }

    function calculateResult() {
        if(firstNumber === null || operator === '') {
            return
        }

        const secondNumber = Number(display || '0')
        if(operator === '÷' && secondNumber === 0) {
            setExpression(`${pendingExpression} 0`)
            setDisplay(`Error`)
            setHasCalculated(true)
            setFirstNumber(null)
            setOperator('')
            return
        }

        let answer

        if(operator === '+') {
            answer = firstNumber + secondNumber
        } else if(operator === '−') {
            answer = firstNumber - secondNumber
        } else if(operator === '×') {
            answer = firstNumber * secondNumber
        } 
        else if(operator === '÷') {
            answer = firstNumber / secondNumber
        } else {
            return
        }

        answer = Number(answer.toFixed(10))

        setExpression(`${pendingExpression} ${formatNumber(String(secondNumber))}`)
        setDisplay(String(answer))
        setHasCalculated(true)
        setFirstNumber(null)
        setOperator('')
    }

    function formatNumber(value) {
        if(value === '' || value === 'Error') {
            return value
        }

        const parts = value.split('.')
        const wholeNumber = Number(parts[0]).toLocaleString('en-US') 

        if(parts.length === 1) {
            return wholeNumber
        }

        return wholeNumber + '.' + parts[1]
    }

    const currentDisplay = 
        firstNumber !== null
            ? formatNumber(String(firstNumber)) +
                ' ' + operator + ' ' + 
                (display === '' ? '' : formatNumber(display))
            : formatNumber(display || '0')

    function changeSign() {
        if(display === '' || display === '0') {
            return
        }

        if(display.startsWith('-')) {
            setDisplay(display.slice(1))
        } else {
            setDisplay('-' + display)
        }
    }

    function convertToPercent() {
        const number = Number(display || '0')
        setDisplay(String(number / 100))
    }

    function enterDigit(digit) {
        if(hasCalculated) {
            setDisplay(digit)
            setExpression('')
            setHasCalculated(false)
        } else {
            setDisplay(display + digit)
        }
    }

    function clearCalculator() {
        setDisplay('')
        setFirstNumber(null)
        setOperator('')
        setExpression('')
        setHasCalculated(false)
        setPendingExpression('')
    }

    return (
        <main className={styles.calculator}>
            <button
                type="button"
                className={styles.menu}
                aria-label="Menu"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
            
            <section className={styles.display} aria-label="Calculator display">
                <div className={styles.expression}>{expression}</div>
                <div className={styles.result}>{currentDisplay}</div>
            </section>

            <section className={styles.keypad}>
                <button type="button" 
                    className={styles.utility}
                    onClick={clearCalculator}
                    >
                        C
                </button>

                <button 
                    type="button" 
                    className={styles.utility}
                    onClick={changeSign}
                    >
                        +/−
                </button>

                <button 
                    type="button" 
                    className={styles.utility}
                    onClick={convertToPercent}
                    >
                        %
                </button>

                <button 
                    type="button" 
                    className={styles.operator}
                    onClick={() => chooseOperator('÷')}
                    >
                        ÷
                </button>

                <button type="button" onClick={() => enterDigit('7')}>7</button>
                <button type="button" onClick={() => enterDigit('8')}>8</button>
                <button type="button" onClick={() => enterDigit('9')}>9</button>
                <button 
                    type="button" 
                    className={styles.operator}
                    onClick={() => chooseOperator('×')}
                    >
                        ×
                </button>

                <button type="button" onClick={() => enterDigit('4')}>4</button>
                <button type="button" onClick={() => enterDigit('5')}>5</button>
                <button type="button" onClick={() => enterDigit('6')}>6</button>
                <button 
                    type="button" 
                    className={styles.operator}
                    onClick={() => chooseOperator('−')}
                    >
                        −
                </button>

                <button type="button" onClick={() => enterDigit('1')}>1</button>
                <button type="button" onClick={() => enterDigit('2')}>2</button>
                <button type="button" onClick={() => enterDigit('3')}>3</button>
                <button 
                    type="button" 
                    className={styles.operator}
                    onClick={() => chooseOperator('+')}
                    >
                        +
                </button>

                <button type="button" className={styles.zero} onClick={() => enterDigit('0')}>0</button>
                <button type="button" onClick={addDecimal}>.</button>
                <button 
                    type="button" 
                    className={styles.operator}
                    onClick={() => calculateResult()}
                    >
                        =
                </button>

            </section>
        </main>
    )
}

export default Calculator