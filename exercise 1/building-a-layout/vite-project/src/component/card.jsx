import React from 'react'

export function Card({data}) {
  return (
    <div className='card'>
    <img src = {data.image}></img>
    <h1>{data.cardTitle}</h1>
    <p>{data.cardDescription}</p>
    <button><a href={data.button.url}>{data.button.label}</a></button>

    </div>
  )
}

