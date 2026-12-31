
import { useState } from "react";

function Header({ cart }) {

  const [search, setSearch] = useState("");

  function handleSearch() {
    const products = document.getElementById("products");

    if (products) {
      products.scrollIntoView({
        behavior: "smooth"
      });

      alert("Searching for: " + search);
    }
  }

  return (
    <header>
      <img src="/images.jfif" alt="Logo" />
      <h3>fashionista</h3>

      <nav className="navbar">
        <ul>
          <li>home</li>
          <li>men</li>
          <li>accessories</li>
          <li>women</li>
          <li>about</li>
          <li>contact</li>

          
          <button className="btn" onClick={handleSearch}>
            SEARCH
          </button>

          <li className="cart-icon">
            🛒
            <span>{cart.length}</span>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
