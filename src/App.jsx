import { useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Menu from "./components/Menu"
import Cart from "./components/Cart"
import Footer from "./components/Footer"

function App() {

  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    const existing = cart.find((i) => i.name === item.name)

    if (existing) {
      setCart(
        cart.map((i) =>
          i.name === item.name
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      )
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const increase = (name) => {
    setCart(
      cart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  const decrease = (name) => {
    setCart(
      cart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <>
      <Navbar />

      <Hero />

      <Menu addToCart={addToCart} />

      <Cart
        cart={cart}
        increase={increase}
        decrease={decrease}
        total={total}
      />

      <Footer />
    </>
  )
}

export default App
