import React, { useEffect, useState } from 'react'

const EffectWithParams = () => {
    const [count, setcount] = useState(0)
    const incrimenter = () => {
        setcount(count+1 );
    }
    useEffect(() => {
      document.title = `le nombre de clique est ${count} fois`
    
    }, [count])
    
  return (
    <div>
        <p> vous avez cliquez {count} fois</p>
        <button onClick={incrimenter}>cliquez ici</button>
    </div>
  )
}

export default EffectWithParams
