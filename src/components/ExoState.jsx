import React, { useState } from 'react'
//stocker et gerer l'etat initail d'un composant
function ExoState() {
    const [col, setcol] = useState("red")
    const changerCol = () => {
        if(col === "red"){
            setcol("green")
        }else{
            setcol("red")
        } // setcol(col === "red" ? "green" : "red")
    }
    
  return (
   <>
   <h1 style={{color : col}}>Exercice State</h1>
   <button onClick={changerCol}>change color</button>
   </>
  )
}
export default ExoState
