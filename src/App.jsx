import './App.css'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Menu from './components/Menu'

function App() {

  const [cart, setCart] = useState([])

  const addToCart = (product) => {

    const existing = cart.find(item => item.id === product.id)

    if (existing) {

      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

      setCart(updatedCart)

    } else {

      setCart([...cart, { ...product, quantity: 1 }])

    }

  }

  const increaseQuantity = (id) => {

    const updatedCart = cart.map(item =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )

    setCart(updatedCart)
  }

  const decreaseQuantity = (id) => {

    const updatedCart = cart
      .map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter(item => item.quantity > 0)

    setCart(updatedCart)
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div>

      <Navbar cart={cart} />

      <Menu addToCart={addToCart} />

      <div className="cart">

        <h2>Shopping Cart</h2>

        {cart.map(item => (

          <div key={item.id} className="cart-item">

            <p>
              {item.name} - {item.price * item.quantity} €
            </p>

            <div>

              <button onClick={() => decreaseQuantity(item.id)}>
                −
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => increaseQuantity(item.id)}>
                +
              </button>

            </div>

          </div>

        ))}

        <h3>Total: {total} €</h3>

      </div>

    </div>
  )
}

export default App