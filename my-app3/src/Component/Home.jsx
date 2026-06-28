import React from 'react'
import ProductCard from './ProductCard'
import {useNavigate} from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import './Home.css'

function Home({ productList, nm, setNm, addToCart, incQuantity }) {

    const navigate = useNavigate()

    return ( 
        <div>

            <h1>Products</h1>

            <input className='sch' type="text" onChange={(e) => setNm(e.target.value)} />

            <div style={{ display: "flex", flexWrap: "wrap" }}>
                {
                    productList.filter((e) => e.name.toLowerCase().includes(nm.toLocaleLowerCase()))
                        .map((e) => {
                            return (
                                <ProductCard key={e.id} product={e} incQuantity={incQuantity} addToCart={addToCart} />
                            )
                        })
                }
            </div>

        </div>
    )
}

export default Home
