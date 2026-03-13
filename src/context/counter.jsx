import { createContext, useState } from "react";

export const CounterContext = createContext(null);

export function CounterProvider(props) {
    const [count, setCount] = useState(6);
    return <CounterContext.Provider value={{ count, setCount }}>{props.children}</CounterContext.Provider>
}

export default CounterProvider;