import React, { useContext } from 'react'
import Navbar from './Navbar'
import ContextFun from '../ContextFun'

function Two() {

    const th = useContext(ContextFun)

    return (
        <div style={{border:"1px solid currentColor",height:"200px",width:"200px",backgroundColor:th,padding:"20px",margin:"10px"}}>
            Component 2
        </div >
    )
}

export default Two
