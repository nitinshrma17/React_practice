import React from 'react'
import Cart from './Cart'

function CartPage({ cart, removeFromCart }) {

    console.log("Cart array : ",cart);
    

    return (
        <>
            <h1>Cart </h1>

            <div style={{ display: "flex" }}>
                {
                    cart.map((p) => {
                        return (
                            <Cart key={p.id} product={p} removeFromCart={removeFromCart} />
                        )
                    })
                }
            </div>
        </>
    )
}

export default CartPage
