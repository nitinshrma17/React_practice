import { useEffect, useState } from 'react'
import './App.css'
import ProductCard from './Component/ProductCard'
import six from './assets/six.png'
import three from './assets/three.png'
import Eight from './assets/Eight.png'
import Cart from './Component/Cart'
import { BrowserRouter, Routes, Route, useNavigate, data } from 'react-router-dom'
import Api from './API Fetch/Api'

function App() {

  const [count, setCount] = useState(0)

  const product = [
    {
      id: 1,
      image: "https://images-eu.ssl-images-amazon.com/images/I/81UzTP9+ZHL._AC_UL165_SR165,165_.jpg",
      name: "VW 80 cm (32 inches) Spectra Series HD Ready Smart QLED Android TV VW32AQ3",
      star: six,
      rating: "6",
      data: "200+ bought in past month",
      discount: "2",
      price: "9,499.00",
      prime: "prime",
      prime2: "Free delivery",
      date: "Monday, June 22",
      quantity: 15
    },
    {
      id: 2,
      image: "https://images-eu.ssl-images-amazon.com/images/I/71eleIP2QZL._AC_UL165_SR165,165_.jpg",
      name: "Uniboom_Optima Series 80 cm (32 inch) HD Smart LED TV |Android TV with Voice Command App |5000+ Free Movies |30W Sonic Boom Speakers| 500+ Certified Apps |Mobile Remote |Mobile Screen Cast-32S-ULT-AED",
      star: Eight,
      rating: "87",
      data: "1k+ bought in last month",
      discount: "5",
      price: "9,490.00",
      delivery: "Free delivery by Amazon",
      date: "Wednesday, June 24",
      quantity: 4
    },

    {
      id: 3,
      image: "https://images-eu.ssl-images-amazon.com/images/I/815ZvsHky7L._AC_UL165_SR165,165_.jpg",
      name: "Lenovo LOQ 2024, Intel Core i5-13450HX, 13th Gen, NVIDIA RTX 4050-6GB, 16GB RAM, 512GB SSD, FHD 144Hz, 15.6/39.6cm, Windows 11, Office Home 2024, Grey, 2.4Kg, 83DV018JIN, 1Yr ADP Free Gaming Laptop",
      star: three,
      rating: "3,125",
      data: "1k+ bought in last month",
      discount: "10",
      price: "99,490.00",
      delivery: "Free delivery by Amazon",
      date: "Monday, June 22",
      quantity: 100
    },

    {
      id: 4,
      image: "https://images-eu.ssl-images-amazon.com/images/I/81XLQsK9gvL._AC_UL165_SR165,165_.jpg",
      name: "Lenovo LOQ Essential AMD Ryzen 7 7735HS | NVIDIA RTX 4050 6GB (16GB RAM/512GB SSD/144Hz Refresh Rate/15.6 (39.6cm)/Windows 11/Office Home 2024/3 Mon. Game Pass/Grey/1.8Kg), 83S0009TIN Gaming Laptop",
      star: three,
      rating: "3,125",
      data: "1k+ bought in last month",
      discount: "2",
      price: "97,990.00",
      prime: "prime",
      prime2: "Free delivery",
      // delivery:"Free delivery by Amazon",
      date: "Wednesday, June 24",
      quantity: 0
    },

    {
      id: 5,
      image: "https://images-eu.ssl-images-amazon.com/images/I/817rSMX4oEL._AC_UL165_SR165,165_.jpg",
      name: "Samsung 108 cm (43 inches) D Series Brighter Crystal 4K Dynamic Ultra HD Smart LED TV UA43DUE80AKLXL (Titan Gray)",
      star: three,
      rating: "5,525",
      data: "50+ bought in last month",
      discount: "5",
      price: "29,990.00",
      prime: "prime",
      prime2: "Free delivery",
      // delivery:"Free delivery by Amazon",
      date: "Wednesday, June 24",
      quantity: 3
    },

    {
      id: 6,
      image: "https://images-eu.ssl-images-amazon.com/images/I/71qmvfFcUPL._AC_UL165_SR165,165_.jpg",
      name: "UNICRON 24”INCH HD Ready Android Smart LED TV | WiFi Enabled | Built-in Apps Compatible (YouTube, Netflix, Prime Video) | Screen Mirroring | HDMI, USB Connectivity | Premium Slim & Stylish",
      star: six,
      rating: "3",
      data: "100+ bought in last month",
      discount: "3",
      price: "6,989.00",
      // prime:"prime",
      // prime2:"Free delivery",
      delivery: "Free delivery by Amazon",
      date: "Thursday, June 25",
      quantity: 589
    },
    {
      id: 7,
      image: "https://m.media-amazon.com/images/I/815zP9dVBmL._AC_SY200_.jpg",
      name: "AAKRITI ART CREATIONS Terracotta Table Lamp for Study Room, Bedroom & Living Room Decoration | Floral Floral Garden Bedside Lamp with Cotton Fabric Shade | Aesthetic Night Lamp",
      star: Eight,
      rating: "1",
      data: "10+ bought in last month",
      discount: "28",
      price: "1,909.00",
      prime: "prime",
      prime2: "Free delivery",
      //  delivery:"Free delivery by Amazon",
      date: "Saturday, June 27",
      quantity: 24
    },
    {
      id: 8,
      image: "https://images-eu.ssl-images-amazon.com/images/I/81x0PUHjMnL._AC_UL165_SR165,165_.jpg",
      name: "Artemade Iron Decorative Mirror Wall Mounted Hanging Sculpture | Metal Golden Rose Design Modern Art Mirror | Framed Home Decor Accent for Living Room, Bedroom, Hallway & Entrances (Artistic, Framed)",
      star: six,
      rating: "218",
      data: "50+ bought in last month",
      discount: "63",
      price: "1,499.00",
      prime: "prime",
      prime2: "Free delivery",
      //  delivery:"Free delivery by Amazon",
      date: "Saturday, June 27",
      quantity: 78
    },
    {
      id: 9,
      image: "https://images-eu.ssl-images-amazon.com/images/I/51hZtBRUFBL._AC_UL232_SR232,232_.jpg",
      name: "Portronics Toad One Bluetooth Mouse with 2.4 GHz & BT 5.3 Dual Wireless, 6 Buttons, Rechargeable, RGB Lights, Connect 3 Devices, Ergonomic Design for Laptop, Smartphone, Tablet (Black)",
      star: three,
      rating: "15",
      data: "50+ bought in last month",
      discount: "26",
      price: "699.00",
      //  prime:"prime",
      //  prime2:"Free delivery",
      delivery: "Free delivery by Amazon",
      date: "Thursday, June 25",
      quantity: 10
    },
    {
      id: 10,
      image: "https://m.media-amazon.com/images/I/81xQ0Y1ZwfL._AC_SY200_.jpg",
      name: "Lenovo LOQ 2024 12th Gen Core i5-12450HX | NVIDIA RTX 3050 6GB (16GB RAM/512GB SSD/15.6 (39.6cm)/Windows 11/Office Home 2024/100% sRGB/3 Mon. Game Pass/Grey/2.4Kg), 83GS00LNIN Gaming Laptop",
      star: six,
      rating: "218",
      data: "50+ bought in last month",
      discount: "63",
      price: "76,499.00",
      prime: "prime",
      prime2: "Free delivery",
      //  delivery:"Free delivery by Amazon",
      date: "Saturday, June 27",
      quantity: 45
    },
    {
      id: 11,
      image: "https://images-eu.ssl-images-amazon.com/images/I/71z+UvKRg8L._AC_UL232_SR232,232_.jpg",
      name: "Portronics Bubble 3.0 Wireless Keyboard with Bluetooth + 2.4 GHz USB Receiver, Rechargeable Battery, Dual Height Adjustment, Multimedia Hotkeys with Numpad, for Laptop, PC, Smartphone, Tablet(Black)",
      star: Eight,
      rating: "1,469",
      data: "2k+ bought in last month",
      discount: "67",
      price: "999.00",
      prime: "prime",
      prime2: "Free delivery",
      //  delivery:"Free delivery by Amazon",
      date: "Saturday, June 27",
      quantity: 7
    },
    {
      id: 12,
      image: "https://images-eu.ssl-images-amazon.com/images/I/51vMo-pHZ5L._AC_UL165_SR165,165_.jpg",
      name: "ZEBRONICS Blanc Slim Wireless Mouse with Rechargeable Battery, BT + 2.4GHz, 4 Buttons, 800/1200/1600 DPI, Silent Operation, Multicolor LED Lights",
      star: six,
      rating: "8,291",
      data: "5k+ bought in last month",
      discount: "3",
      price: "409.00",
      //  prime:"prime",
      //  prime2:"Free delivery",
      delivery: "Free delivery by Amazon",
      date: "Thursday, June 25",
      quantity: 0
    },

  ]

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

      <Api />


      <h1>{count < 0 ? setCount(0) : count}</h1>
      <button onClick={() => setCount(count + 1)}>Inc</button>
      <button onClick={() => setCount(count - 1)}>Dec</button>

      <h1>Cart {cart.length}</h1>

      <div style={{ display: "flex" }}>
        {
          cart.map((p) => {
            return (
              <Cart key={p.id} product={p} removeFromCart={removeFromCart} />
            )
          })
        }
      </div>

      {/* Adding Filter function to Products  */}

        <h1>Products</h1>

      <input type="text" onChange={(e) => setNm(e.target.value)} />
      
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {
          productList.filter((e)=>e.name.toLowerCase().includes(nm.toLocaleLowerCase()))
          .map((e)=>{
            return(
            <ProductCard key={e.id} product={e} incQuantity={incQuantity} addToCart={addToCart} />
            )
          })
        }
      </div>

    </>
  )
}

export default App
