import React, { useContext, useEffect, useState } from 'react'
import countries from '../countries'
import CountryCard from './CountryCard'
import SearchBar from './SearchBar'
import SelectMenu from './SelectMenu'

import {ThemeContext} from '../contexts/ThemeContext'


export default function CountriesContainer() {
 
 const [isDark]= useContext(ThemeContext)

  
 
    const array=countries.map((country,i)=>{
        
        return <CountryCard key={i} name={country.name.common} data={country} capital={country.capital?.[0]} flags={country.flags.png} population={country.population} region={country.region} />
    })
  return (
    <>
     <main className={`${isDark?'dark':'' }`}>
         <div className="search-filter-container">
           <SearchBar/>
           <SelectMenu/>
    
         </div>
         
    
         <h1 style={{textAlign: 'center'}}></h1>
    <div className='countries-container'>
{array}
    </div>
    </main>
    </>
  )
}
