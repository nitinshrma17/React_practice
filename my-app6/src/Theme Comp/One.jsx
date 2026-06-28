import React, { useContext } from 'react'
import Navbar from './Navbar'
import ContextFun from '../ContextFun'

function One() {

  const theme = useContext(ContextFun)

  return (
    <div style={{border:"1px solid currentColor",padding:"20px",margin:"10px",height:"200px",width:"200px",backgroundColor:theme}}>
      Component One
    </div>
  )
}

export default One