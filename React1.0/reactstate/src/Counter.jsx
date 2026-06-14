import { useState } from "react";


export default function Counter(){
    let[count, setState]=useState(0);
    function incCount(){
        setState(count+1);
        console.log(count);
    }
    return(
        <>
        <p>Count={count}</p>
        <button onClick={incCount}>inc count </button>
        </>
    );
}