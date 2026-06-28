import React from 'react'
import Comp3 from './Comp3'
import UserContext from './UserContext'

function Comp1() {

    const name = "Nitin Sharma"

  return (
    <UserContext.Provider value={name}>
      <Comp3 />            {/*  Here Comp3 is like called here => if called Comp1 then Comp3 will also render  */}
      {/* Here only Comp3 can access/use Context data */}
    </UserContext.Provider>
  )
}

export default Comp1
