import React from 'react'
import CompTwo from './CompTwo'

function CompOne() {

    const name = "Nitin"

    return (
        <>
            <h1> Called Component 1</h1>
            <h2 style={{marginLeft:"50px"}}>returned</h2>
            <CompTwo name={name} />
        </>
    )
}

export default CompOne
