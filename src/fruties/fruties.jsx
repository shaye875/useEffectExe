import React, { useEffect, useState } from 'react'

const Fruties = () => {
    const [fruties, setFruties] = useState([])
    async function fetchFruties() {
        const res = await fetch("http://localhost:3000/api/status")
        const data = await res.json()
        setFruties(data)
    }
    useEffect(()=>{
        fetchFruties()
    },[])
    return (
        <div>
           {fruties.map((item)=>{
            return(
                <h4>{item}</h4>
            )
           })}
        </div>
    )
}

export default Fruties
