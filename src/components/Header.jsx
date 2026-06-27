import { useContext } from "react"
import {ThemeContext} from "../contexts/ThemeContext"


export default function Header() {

  const [isDark,setDarkmode] = useContext(ThemeContext)
// if(isDark){
//   document.body.classList.add('dark')
// }else{
//   document.body.classList.remove('dark')
// }
console.log('hii')

  return (
    <header className={`header-container ${isDark?'dark':''}`} >
        <div className="header-content">
        <h2 className="title">Where in the world</h2>
        <p onClick={()=>{
         
          setDarkmode(!isDark)
            localStorage.setItem('isDark',!isDark)
         
        }}><i className={`fa-solid ${isDark?'fa-sun':'fa-moon'} `}></i>&nbsp;&nbsp;{!isDark?'Dark Mode':'light  mode'}</p>
        </div>
    </header>
  )
}
