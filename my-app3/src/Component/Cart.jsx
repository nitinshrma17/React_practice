import React from 'react'
import './ProductCard.css'

function Cart({ product , removeFromCart}) {
    return (
            <div id='main'>
    
                <div style={{ display: "flex", justifyContent: "center" }}>
                    <img src={product.image} alt="" />
                </div>
                <p id='p'>{product.name}</p>
    
                {/* Rating */}
                <div style={{ display: "flex", alignItems: "center" }}>
                    <img src={product.star} alt="" style={{ height: "12px" }} />
                    <div style={{ fontSize: "11px", opacity: "0.8", marginLeft: "4px", position: "relative", top: "1px" }}>{product.rating}</div>
                </div>
    
                {/* Bought in past month */}
                <div id='d'>{product.data}</div>
    
                {/* Price */}
                <div style={{ display: "flex", alignItems: "center", marginBottom: "2px", marginTop: "3px" }}>
                    <span>₹{product.price}</span>
                </div>
    
                <div style={{ opacity: 0.8, fontSize: "12px" }}>Get it by <b>{product.date}</b></div>
    
                <button className='btn'  onClick={()=>removeFromCart(product) }>Remove</button>
            </div>
    )
}

export default Cart
