import Header from "./components/Header";
import "./App.css";
import Hero from "./components/Hero";
import Products from "./components/Product";
import Sneakers from "./components/Sneaker";
import Watches from "./components/Watches";
import Footer from "./components/Footer";
import { useState } from "react";
import Cart from "./components/Cart";

function App() {
  const [cart, setCart] = useState([]);
  return (
    <>
      <Header cart={cart}/>
      <Hero />
      <Products cart={cart} setCart={setCart}/>
      <Sneakers cart={cart} setCart={setCart}/>
      <Watches cart={cart} setCart={setCart}/>
      <Cart cart={cart} setCart={setCart} />
      <Footer/>

    </>
  );
}

export default App;
