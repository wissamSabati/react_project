import React, { useState } from 'react'
//usestate pour gérer l'etat d'un composant : une variable d'état et une fonction pour la mettre à jour , le composant se re-render à chaque fois que l'état change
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
