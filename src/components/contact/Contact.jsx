import React from 'react'
import './Contact.css'
function Contact() {
  return (
   <form className='form'>
    <label htmlFor="name">Non </label>
    <input type="text" />

    <label htmlFor="prenom">Prenom</label>
    <input type="text"/>

    <label htmlFor="password">Password</label>
    <input type="password"/>

    <label htmlFor="email">Email</label>
    <input type="email"/>
    
    <input type="submit" name='envoyer'/>
   </form>
  )
}

export default Contact
