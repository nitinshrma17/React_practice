import React, { useContext, useState } from 'react'
import './App.css'
// import CompOne from './Props Drilling/CompOne'
// import Comp3 from './Context API/Comp3'
// import Comp1 from './Context API/Comp1'
import Navbar from './Theme Comp/Navbar'
import ContextFun from './ContextFun'
import One from './Theme Comp/One'
import Two from './Theme Comp/Two'

function App() {

  const [theme, setTheme] = useState("dark")

  function changeTheme(theme) {

    setTheme(prev => prev === "dark" ? "light" : "dark")

  }


  return (
    <div className={theme} style={{minHeight:"100vh",borderColor:theme,padding:"10px"}}>
      check

      {/* Props Drilling */}
      {/* <CompOne name = {name}/> */}

      {/* Context API  */}
      {/* <Comp1 /> */}
      {/* <Comp3 />   Can't access name bcz can access only when used in between Provider and there only */}

      <ContextFun.Provider value={theme}>
        {/* <div className={theme} style={{minHeight:"100vh", backgroundColor:theme}}> */}
          <Navbar changeTheme={changeTheme} />
          <One />
          <Two />
        {/* </div> */}
      </ContextFun.Provider>


    </div >
  )
}

export default App
