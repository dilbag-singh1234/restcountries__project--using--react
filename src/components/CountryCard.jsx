import React from 'react'
import { Link } from 'react-router'

export default function ({name,flags,population,region,capital,data}) {
  return (
    
    <div  className='country-card'>
      <Link to={ `/${name}`} state={data} >
           <img src={flags} alt={name} />
          <div className="card-text">
              <h3 className="card-title">{name}</h3>
              <p><b>Population:{population} </b></p>
              <p><b>Region:{region} </b></p>
              <p><b>Capital:{capital} </b></p>
          </div>
           </Link>
          </div>
         
  )
}
