import React from 'react'
import ShowPlanets from './components/ShowPlanets'
const planets = ['Mars', 'Venus', 'Jupiter', 'Earth', 'Saturn', 'Neptune'];

function App() {

  return (
    <>

      <ShowPlanets name = {planets}/>
      

    </>
  )
}

export default App
