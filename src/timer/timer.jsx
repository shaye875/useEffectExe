import React, { useEffect, useState } from 'react'

const Timer = () => {
    let timer
    const [secund, setSecund] = useState(0)
    useEffect(() => {
        timer = setInterval(() => {
            // setSecund(secund + 1)
        }, 1000)
        clearInterval(timer)
    })

    return (
        <div>
            <h1>timer: {secund}</h1>
            <button onClick={() => {
                clearInterval(timer)
            }}>stop</button>
        </div>
    )
}

export default Timer
