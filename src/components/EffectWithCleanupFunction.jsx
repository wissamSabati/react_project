import React, { useEffect, useState } from 'react'
const EffectWithCleanupFunction = () => {

   const [count, secount] = useState(0)
   useEffect(() => {
    const interval = setInterval(() => {
        secount((count) => count + 1)
    }, 1000);
      return () =>  clearInterval(interval)
   }, [])
   

  return (
  <>
  compteur :{count}
  </>
  )
}

export default EffectWithCleanupFunction
