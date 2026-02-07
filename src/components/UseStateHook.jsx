import React, { useState } from 'react'

function UseStateHook() {
    const [count, setcount] = useState(0)
    const incrémentation = () => {
         setcount(count + 1)
    }
    const décrémentation = () => {
        setcount(count - 1)
    }
  return (
    <>
    <h1>mon compteur initail est {count}</h1>
    <button onClick={incrémentation}>Incrémenter</button>
    <button onClick={décrémentation}>Décrémenter</button>
    </>
  )
}

export default UseStateHook
