import React, {useContext, useState} from "react";
import { CounterContext } from "../context/counter";

const CounterComponent = function(){
    // const [count, setCount] = useState(12);
    const counterContext = useContext(CounterContext);
    return (
        <div>
              {/* <p>count compoenent -{count}</p>
              <h6>Number is {count % 2 == 0 ? "Even" : "Odd"}</h6> */}

            <button onClick={function(){return counterContext.setCount(counterContext.count + 1)}}>Increment</button>
            <button onClick={function(){return counterContext.setCount(counterContext.count - 1)}}>Decrement</button>

        </div>
    );
};

export default CounterComponent;