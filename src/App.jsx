import Signup from './signup-page.jsx'
import { createContext, useState } from 'react'
export const useLanguage = createContext()
import LogInPage from './login-page.jsx'
import { BrowserRouter, Routes, Route, Navigate  } from 'react-router-dom'

function App() {
const [language, setLanguage] = useState("English")
  return (
    <>

    <BrowserRouter>
      <useLanguage.Provider value={{language, setLanguage}}>
        <Routes>
          <Route path='/' element={<Navigate to="/in" replace></Navigate>}></Route>
          <Route path='/in/' element={<Signup></Signup>}></Route>
          <Route path="/in/login" element={<LogInPage></LogInPage>}></Route>
        </Routes>
      </useLanguage.Provider>

      
    </BrowserRouter>
      
    
    </>
  )
}

export default App
