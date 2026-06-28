import React from 'react'
import CompThree from './CompThree'

function CompTwo({ name }) {
    return (
        <>
            <h1>Component 2</h1>
            <h2 style={{marginLeft:"50px"}}>returned</h2>
            <CompThree name={name} />
        </>
    )
}

export default CompTwo
