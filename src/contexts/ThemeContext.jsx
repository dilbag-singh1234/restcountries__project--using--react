import { createContext, useState } from "react"

export  const ThemeContext =createContext()



export default function ContextProvider({children}){
const [isDark,setDarkmode] = useState(JSON.parse(localStorage.getItem('isDark')))


return (
    <div>
         <ThemeContext.Provider value={[isDark,setDarkmode]}>

{
children

}
</ThemeContext.Provider>
    </div>
)
}