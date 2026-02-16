import React, { useEffect,useState } from 'react'

const Operator = () => {
     const [count, setCount] = useState(0)
    useEffect(()=>{
        console.log("Mounted")
    },[count])
  return (
    <div>
      <h1>Hello Operator</h1>
      <button  onClick={()=>setCount(count+1)}>count: {count}</button>
    </div>
  )
}

export default Operator
