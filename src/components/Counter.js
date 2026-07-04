import { useState } from "react";
import CounterButton from "./CounterButton";
import CounterMessage from "./CounterMessage";
import "../styles/Counter.css";

function Counter() {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(previousCount => previousCount + 1);
    };

    const decrement = () => {
        if (count > 0) {
            setCount(previousCount => previousCount - 1);
        }
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div className="counter-container">

            <h1>Counter Application</h1>

            <h2>{count}</h2>

            <div className="button-group">

                <CounterButton
                    text="Increment"
                    onClick={increment}
                />

                <CounterButton
                    text="Decrement"
                    onClick={decrement}
                />

                <CounterButton
                    text="Reset"
                    onClick={reset}
                />

            </div>

            <CounterMessage
                count={count}
            />

        </div>
    );
}

export default Counter;