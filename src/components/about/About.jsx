import React from 'react'
import img from './img.jpg'
function About(props) {
  // ou bien directement {nom , age} au lieu de props et on les appellerait directement dans le code    

    // const nom = props.nom   distructuring assigner le meme nom de la props à la var 
    // const age = props.age      on va les appeller directement avec nom et age seulement 
  return (
    <div className='about'>
      <h2>A propos de nous</h2>
      <p>bienvenue {props.nom} qui a l'age {props.age}ans sur notre site</p>
     <img src={img} />
    </div>
  )
}

export default About
