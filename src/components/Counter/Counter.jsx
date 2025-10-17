import React, {useState}from "react";

import "./Counter.css"

function Counter(){

     const [count, setCount] = useState(10)


    return(
         <div className="cal">
            <div className="count-display">{count}</div>
    <button className="button" onClick={()=>setCount(count+10)}>+10</button>
    <button className="button" onClick={()=>setCount(count+5)}>+5</button>
    <button className="button" onClick={()=>setCount(count+1)}>+1</button>
    <button className="button" onClick={()=>setCount(count-1)}>-1</button>
    <button className="button" onClick={()=>setCount(count-5)}>-5</button>
    <button className="button" onClick={()=>setCount(count-10)}>-10</button>
    <button className="reset" onClick={()=>setCount(0)}>Reset</button>
   </div>
    )
}
export default Counter;