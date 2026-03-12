import { useState } from "react"

import pizza from '../assets/images/pizza.jpg'
import burger from '../assets/images/burger.jpg'
import fries from '../assets/images/fries.jpg'
import cola from '../assets/images/cola.jpg'

function Menu({ addToCart }) {

  const [filter, setFilter] = useState("all")

  const products = [
    { id: 1, name: "Pizza", price: 10, image: pizza, category: "pizza" },
    { id: 2, name: "Burger", price: 8, image: burger, category: "burger" },
    { id: 3, name: "Fries", price: 5, image: fries, category: "fries" },
    { id: 4, name: "Cola", price: 3, image: cola, category: "drinks" }
  ]

  return (
    <div className="menu">

      <h2>Our Menu</h2>

      <div className="filters">

        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pizza")}>Pizza</button>
        <button onClick={() => setFilter("burger")}>Burger</button>
        <button onClick={() => setFilter("fries")}>Fries</button>
        <button onClick={() => setFilter("drinks")}>Drinks</button>

      </div>

      <div className="menu-container">

        {products
          .filter(product => filter === "all" || product.category === filter)
          .map(product => (

            <div className="card" key={product.id}>

              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p>{product.price} €</p>

              <button onClick={() => addToCart(product)}>
                Add to cart
              </button>

            </div>

        ))}

      </div>

    </div>
  )
}

export default Menu