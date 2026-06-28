import { useEffect, useState } from 'react'
import './App.css'
import ProductCard from './Component/ProductCard'
import Cart from './Component/Cart'
import { BrowserRouter, Routes, Route, useNavigate, data } from 'react-router-dom'
import product from './Product.js'
import Api from './API Fetch/Api'
import CartPage from './Component/CartPage.jsx'
import Home from './Component/Home.jsx'
import Navbar from './Navbar/Navbar.jsx'

function App() {

  const [count, setCount] = useState(0)

  const [productList, setProductList] = useState(product);

  function incQuantity(id) {
    const updateProduct = productList.map((product) => {
      if (product.id === id && product.quantity < 100) {
        return { ...product, quantity: product.quantity + 1 }
      }
      return product;
    })
    setProductList(updateProduct)
  }

  const [cart, setCart] = useState([])

  function addToCart(product) {
    setCart((cart) => [...cart, product])

    console.log("Added : ",product);
    

    setProductList((list) =>
      list.map((p) =>
        p.id === product.id && p.quantity > 0
          ? { ...p, quantity: p.quantity - 1 }
          : p
      )
    );

  }
  console.log(cart);

  function removeFromCart(product) {

    setCart((cart) => cart.filter((e) => e.id !== product.id));

    setProductList((list) =>
      list.map((p) =>
        p.id === product.id
          ? { ...p, quantity: p.quantity + 1 }
          : p
      )
    );
  }

  //   useEffect 

  useEffect(() => {
    console.log("Every Render");
  })

  useEffect(() => {
    console.log("Only once when mount");
  }, []) // passing dependency array

  useEffect(() => {
    console.log("Only when variable state changes");
  }, [count])

  const [nm, setNm] = useState("")


  return (
    <>

      {/* <Api /> */}
      <Navbar cartLength={cart.length}/>


      <Routes>
        <Route path='/' element={<Home productList = {productList} nm={nm} setNm = {setNm} addToCart = {addToCart} incQuantity = {incQuantity}   />}></Route>
        <Route path='/cart' element={<CartPage cart={cart} removeFromCart={removeFromCart} />} />
      </Routes>
      

    </>
  )
}

export default App
