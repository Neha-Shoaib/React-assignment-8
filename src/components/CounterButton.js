import { useState } from "react";
 export default function CounterButton() {
    const[count, setCount]= useState(0);
 const increaseCounter =()=> {
    setCount(count+1);
 }
 return(
    <>
    <p>Click to increase count:</p>
    <span>{count}</span>
    <button onClick={increaseCounter}>+</button>
    
    </>
 )
}