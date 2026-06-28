import React from 'react'
import CompFour from './CompFour'

function CompThree({name}) {
  return (
          <>
              <h1>Component 3</h1>
            <h2 style={{marginLeft:"50px"}}>returned</h2>

              <CompFour name={name} />
          </>
      )
}

export default CompThree
