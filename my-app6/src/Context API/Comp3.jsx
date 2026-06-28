import React, { useContext } from 'react'
import UserContext from './UserContext'

function Comp3() {

    const name = useContext(UserContext)

  return (
    <div>
      <h1>My name is : {name}</h1>
    </div>
  )
}

export default Comp3
