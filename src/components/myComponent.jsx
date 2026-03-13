import React, { useEffect, useState } from "react";

function Mycomponent() {
    const [count ,setCount] = useState(0);
    const [count1 , setCount1] = useState(10)
    useEffect(() => {
        console.log("App component is mounting");
    }, []);

    useEffect(function(){
        console.log("count got updated", count);
    }, [count])

    return <div>
        <p>Count is {count}</p>
        <button onClick={function(){ return setCount(count + 1)}}>set count</button>
        <button onClick={function(){ return setCount1(count1 + 1)}}>set count1</button>
    </div>;
}

export default Mycomponent;