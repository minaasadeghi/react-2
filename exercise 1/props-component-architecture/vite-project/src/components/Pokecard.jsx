import React from 'react';

function Pokecard({ id, name, type, image }) {
  return (
    <div >
      <h1>{name}</h1>
      <img src={image} alt={name} />
      <p>Type: {type}</p>
      <p>ID: {id}</p>
    </div>
  );
}

export default Pokecard;