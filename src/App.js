// // // import React, { useEffect } from "react";
// // // import CounterComponent from "./components/CounterComponent";
// // // import { useContext } from "react";
// // // import { CounterContext } from "./context/counter";

// // // import Cart from "./components/cart"
// // // import Item from "./components/item"
// // // import {useContext} from "react"
// // // import Input from "./components/input";
// // // import Button from "./components/Button";
// // // import Card from "./components/card";
// // import Counter from "./components/count";
// // import {useDispatch} from 'react-redux';
// // // import Mycomponenent from "./components/myComponent";
// // function App() {
// //     // const counterState = useContext(CounterContext);
// //     // console.log("context", counterState);
// //     // return (
// //     //     <div className="App">
// //     //         <h1>Count is {counterState.count}</h1>
// //     //         <CounterComponent/>
// //     //         <CounterComponent/>
// //     //         <CounterComponent/>
// //     //         <CounterComponent/>
// //     //     </div>
// //     // )
// //     // return(
// //     //     <div className="App">
// //     //         <Item name = "Mackbook pro" price = {100000}/>
// //     //         <Item name = "Pendrive" price = {4000} />
// //     //         <Item name = "Mobile" price = {35000}/>
// //     //         <Cart/>
// //     //     </div>
// //     // )
// //     // return(
// //     //     <div className="App">
// //     //         <h1>Weather forecase</h1>
// //     //         <Input/>
// //     //         <Button value = "Search"/>
// //     //         <Card/>
// //     //         <Button value = "Refresh"/>
// //     //     </div>
// //     // )
// //     const dispatch = useDispatch();
// //     return (
// //         <h1>hello</h1>
// //     )
// // }

// // export default App;



// import React, { useState } from 'react';
// import './App.css';
// import Card from './components/cards';
// function App() {

// //     let [counter, setCounter] = useState(15)

// //     // let counter = 5;

// //     function addValue(){
// //         console.log(counter+1)
// //         // counter = counter + 1;
// //         setCounter(counter+1);
    
// //     }

// //     function removevalue(){
// //         if(counter !=0){
// //         setCounter(counter-1);
// //         }
// //     }
// //   return (
// //     <>
// //     <h1>Counter</h1>
// //     <h2>Counter value: {counter}</h2>

// //     <button onClick={addValue}>Add value</button>
// //     <br/>
// //     <button onClick={removevalue}>remove value</button>
// //     </>
// //   );
// // const [color, setColor] = useState("green");
// // return(
// //     //    <>
// //     //    <h1 className='bg-green-400 text-black p-4 rounded-xl'> Tailwind </h1>
// //     //    <Card weather = "cold"/>
// //     //    <Card weather = "hot"/>
// //     //    <Card weather = "shower"/>
// //     //    <Card weather = "spring"/>

// //     //    </>
// //     <div className='w-full h-screen duration-200' style={{ backgroundColor: color }}>
// //     {/* Content goes here */}
// // </div>

// // )
// const [color, setColor] = useState("green");
// console.log(color);

// return (
//     <div className='min-h-screen w-full flex items-center justify-center' style={{ backgroundColor: color }}>
//         {/* Content inside the full-height, full-width div */}
//         {/* <h1 className="text-white text-4xl font-bold">Full Screen Div Example</h1> */}
//         <div className='fixed flex flex-wrap justify-content-center bottom-12 inset-x-0 px-2'>
//             test
//         </div>
//     </div>
// );
// }

// export default App;


import { useState, useCallback, useEffect, useRef } from "react"
function App() {
// const[color, setColor] = useState("olive")
const [length , setLength] = useState(8)
const [numberAllowed, setNumberAllowed] = useState(false);
const [charAllowed, setCharAllowed] = useState("")
const [password, setPassword] = useState();

const passwordRef = useRef(null);

const copypasstoci = useCallback(()=> {
    window.navigator.clipboard.writeText(password);
}, [password])

const passwordGenerator = useCallback(()=>{
    passwordRef.current?.select();
    password.current?.setSelectionRange(0, 3);
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str +="0123456789"
    if(charAllowed) str +="!@#$%^&*-_+=[]{}~'"
    for(let i=1; i<=length; i++){
        let char = Math.floor(Math.random() * str.length +1)
        pass += str.charAt(char);
    }
    setPassword(pass)
}, [length, numberAllowed, charAllowed, setPassword]);
useEffect(()=>{ passwordGenerator()},[length,numberAllowed,charAllowed, setPassword])
return (
    
//     <>
// <div className="w-full h-screen duration-200"
// style={{backgroundColor: color}}
// > hello</div>
// <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2"> <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
// <button onClick={()=>setColor('green')} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}}
// >green</button>
// <button onClick={()=>setColor('blue')} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}}
// >blue</button>
// <button onClick={()=>setColor('red')} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}}
// >red</button></div></div>
// </>

<div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700 ">
<div> password generator
    <div className="flex shadow rounded-lg overflow-hideen mb-4">
        <input type="text" value={password} className = "outline-none w-full py-1 px-3 " placeholder="password" readOnly ref={passwordRef}></input>
        <button onClick={(copypasstoci)} className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">copy</button>

    </div>
    <div className="flex text-sm gap-x-2">
            <div className="flex items-center gap-x-1">
                <input 
                    type="range"
                    min={6}
                    max={100}
                    value={length}
                    className="cursor-pointer"
                    onChange={(e) => setLength(e.target.value)}
                />
                <label>length: {length}</label>
            </div>
        <div className="flex items-center gap-x-1">
        <input type="checkbox" 
            defaultChecked = {numberAllowed}
            id = "numberInput"
            onChange={(e) => {setNumberAllowed((prev) => !prev)}}>
              
            </input>
            <label>Numbers</label>
        </div>

        </div>
        <div className="flex items-center gap-x-1">
        <input type="checkbox" 
            defaultChecked = {charAllowed}
            id = "characterInput"
            onChange={(e) => {setCharAllowed((prev)=>!prev)}}>
              
            </input>
            <label>Characters</label>
        </div>
    </div>
</div>
// </div>
)
}
export default App
