import React from 'react'


function ShowPlanets({name}) {
  return (
   <>
   
   <ul>{name.map((planet,i)=>(
    <li key={i}>{planet}</li>
    ))}
    </ul>
   </>
  )
}

export default ShowPlanets