function Navbar({ cart }) {

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="navbar">

      <h2>🍔 React Restaurant</h2>

      <ul>
        <li>Home</li>
        <li>Menu</li>
        <li>Contact</li>

        <li className="cart-icon">
          🛒
          <span className="cart-badge">{totalItems}</span>
        </li>

      </ul>

    </nav>
  )
}

export default Navbar