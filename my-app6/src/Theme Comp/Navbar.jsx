import React, { useContext } from 'react'

function Navbar({changeTheme}) {

  return (
    <div id=''>
        <div>
            <button>Home</button>
            <button>About</button>
            <button onClick={changeTheme}>Change Theme</button>
        </div>
    </div>
  )
}

export default Navbar
