import React from 'react';
const animals = [
  { label: 'Horse' },
  { label: 'Turtle' },
  { label: 'Elephant' },
  { label: 'Monkey' },
];

function RenderList() {
    
  return (
<>
<ul>{animals.map((animal,i)=>(
    <li key = {i} >{animal.label}</li>))}
    </ul>
</>  )
}

export default RenderList