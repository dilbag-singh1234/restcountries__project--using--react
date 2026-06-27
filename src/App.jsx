import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from '../src/components/Header'
import SearchBar from './components/SearchBar'
import SelectMenu from './components/SelectMenu'
import Countries from './countries'
import CountriesContainer from './components/CountriesContainer'
import { Outlet } from 'react-router'

import ContextProvider from './contexts/ThemeContext'

function App() {
   


  return (
    <>
  
    <ContextProvider>
     <Header  />
     <Outlet />
     </ContextProvider>
  
   
      </>
    
     

  
  )
}


export default App
