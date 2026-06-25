import React, { useState } from 'react'

function SyntheticEvent() {

        function hello(event){
            console.log(event.target);
            console.log("hello");
            
        }

        const [i,setI] = useState("")
        console.log(i);
        
  return (
    <div>
      <button onClick={()=>hello}>Click</button>
      <input type="text" value={i} onChange={(e)=>setI(e.target.value)} />

    </div>
  )
}

export default SyntheticEvent
