import React, { useState } from 'react'
import './ProductCard.css'

function ProductCard({product,incQuantity,addToCart}) {

    const stockMessage =
     product.quantity === 0
       ? "No Stock Left"
       : product.quantity < 5
       ? "Hurry Up!"
       : "In Stock";

  return (
    <div id='main'>

           <div style={{display:"flex",justifyContent:"end"}}>
            <button style={
                    {
                     backgroundColor : product.quantity <5 ? "red": "yellow",
                     padding:"5px 10px",
                     color: product.quantity <5 ? "white" : "black",
                     borderRadius:"10px",
                     border:"none",
                    }
                }>{stockMessage}</button>
           </div>
        <div style={{display:"flex",justifyContent:"center"}}>
            <img src={product.image} alt="" />
        </div>
      <p id='p'>{product.name}</p>

      {/* Rating */}
      <div style={{display:"flex",alignItems:"center"}}>
        <img src={product.star} alt="" style={{height:"12px"}} />
        <div style={{fontSize:"11px",opacity:"0.8",marginLeft:"4px",position:"relative",top:"1px"}}>{product.rating}</div>
      </div>

      {/* Bought in past month */}
      <div id='d'>{product.data}</div>

        {/* Price */}
      <div style={{display:"flex",alignItems:"center",marginBottom:"2px",marginTop:"3px"}}>
        <span id='reduce'>-{product.discount}%</span>
        <span>₹{product.price}</span>
      </div>

      {/* Prime Delivery */}
      <div style={{fontSize:"13px"}}><span style={{color:"#236cb5",marginRight:"10px"}}>{product.prime}</span>{product.prime2}</div>

      {/* Amazon Delivery */}
      <div style={{fontSize:"13px"}}>{product.delivery}</div>

      <div style={{opacity:0.8,fontSize:"12px"}}>Get it by <b>{product.date}</b></div>


      <div style={{fontSize:"12px",opacity:"0.7",marginTop:"10px"}}>Stock Left <b>: {product.quantity}</b></div>
      
      {product.quantity >0 ? <button className='btn' onClick={()=>addToCart(product)}>Add to Cart</button> : null}
      <button id='incQuantity' onClick={()=>{incQuantity(product.id)}}>+</button>

    </div>
  )
}

export default ProductCard
