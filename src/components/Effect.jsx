import React, { useEffect, useState } from 'react'
//useeffect : gérer les effets de composant (gérer le rendu d'un composant : cycle de vie): appelle une API (fetch) , interaction avec le dom (addEventListener) , timer (setTimeout) ...

function Effect() {
    // useEffect(() => {
    //  //gestion des events , appel d'une API , timer ...
    
    //   return () => {
    //     //les fonctions de nettoyage : supprimer les eventListener , annuler les timers ...
    //   }
    // }, [third])// tableau de dépendances : si une des dépendances change , le useEffect se réexécute remplace le did mount , , tableau vide : le useEffect s'exécute une seule fois au rendu de composant, pas de tableau: à chaque rendu du composant , le useEffect se réexécute (répition infinie)
    


    const [posts, setPosts] = useState([]);
    useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      setPosts(data);
    })
    .catch((erreur) => {
      console.log("Erreur : " + erreur);
    });

    }, [])
    


    //avec async await :: useEffect(() => {
  //   const fetchData = async () => {
  //     const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  //     const result = await response.json();
  //     setData(result);
  //   };
  
  //   fetchData();
// }, []);
  return (
   <>
   <h1>posts</h1>
   <ul>
    {
        posts.map((post) => (
            <>
             <li key={post.id}>{post.title}</li>
             <li key={post.id}>{post.body}</li>
             </>
        ))
    }      
   </ul>
   </>
  )
}

export default Effect
