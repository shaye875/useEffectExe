import React, { useEffect, useState } from 'react'

const Name = () => {
    const [firstName,setFirstName] = useState("")
    const [lastName,setLastName] = useState("")
    const [bool,setbool] = useState(false) 
    useEffect(()=>{
       setbool(true)    
    },[firstName,lastName])
  return (
    <div>
        <input type="text" value={firstName} placeholder='input firt name' onChange={(e)=> setFirstName(e.target.value)}/>
        <input type="text" value={lastName} placeholder='input last name' onChange={(e)=> setLastName(e.target.value)}/>
        {bool && <p>{firstName} {lastName}</p>}
    </div>
  )
}

export default Name
