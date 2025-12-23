import { useState } from "react";

export default function ToggleText() {
    const[visibility, setVisibility]=useState(false);
const handleState =()=>{
    setVisibility(!visibility);
}
return(
    <>
    <h1>Toggle Text</h1>
    <button onClick={handleState}>
{visibility?  'hide text' : 'show text' }
    </button>
    {visibility && ( 
           <p>lorem ipsum abcd random text blah blah</p>
)}
    </>
)
}