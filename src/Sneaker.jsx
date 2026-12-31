function Sneakers({cart,setCart}){
return(
    <section>
    <h2>FOR SHOES</h2>
    <div className="sneaker-container">
       <div className="sneaker-card">
        <img src="/bag9.jpg" alt="bag"/>
        <h5>WHITE SNEAKERS</h5>
        <p>Rs.5000</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "WHITE SNEAKERS",
      price: 2500,
      image: "/bag9.jpg"
    }])
  }
>
</button>
   
       </div>
       <div className="sneaker-card">
        <img src="/bag10.jpg" alt="bag"/>
        <h5>FASHIONABLE SNEAKERS</h5>
        <p>Rs.6000</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "FASHIONABLE SNEAKERS",
      price: 6000,
      image: "/bag10.jpg"
    }])
  }
>
    Add to Cart
</button>
   
       </div>
       <div className="sneaker-card">
        <img src="/bag11.jpg" alt="bag"/>
        <h5>NEW PINK SHOES</h5>
        <p>Rs.4000</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "NEW PINK SHOES",
      price: 4000,
      image: "/bag11.jpg"
    }])
  }
>
    Add to Cart
</button>
       </div>
       <div className="sneaker-card">
        <img src="/bag21.jpg" alt="bag"/>
        <h5>STYLISH BLACK SHOES</h5>
        <p>Rs.4500</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "STYLISH BLACK SHOES",
      price: 4500,
      image: "/bag21.jpg"
    }])
  }
>
    Add to Cart
</button>
       </div>
       <div className="sneaker-card">
        <img src="/bag16.jpg" alt="bag"/>
        <h5>Buy MaxXwear Girls Shoes </h5>
        <p>Rs.3500</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "Buy MaxXwear Girls Shoes",
      price: 3500,
      image: "/bag16.jpg"
    }])
  }
>
    Add to Cart
</button>
   
       </div>
       <div className="sneaker-card">
        <img src="/bag18.jpg" alt="bag"/>
        <h5>White Women's Microfiber Fancy</h5>
        <p>Rs.1269</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "White Women's Microfiber Fancy",
      price: 1269,
      image: "/bag18.jpg"
    }])
  }
>
    Add to Cart
</button>
   
       </div>
       <div className="sneaker-card">
        <img src="/bag19.jpg" alt="bag"/>
        <h5>WOMEN SHOES</h5>
        <p>Rs.4000</p>
       <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "WOMEN SHOES",
      price: 4000,
      image: "/bag19.jpg"
    }])
  }
>
  Add to Cart
</button>
   
       </div>
       <div className="sneaker-card">
        <img src="/bag20.jpg" alt="bag"/>
        <h5>SNEAKER FOR WOMEN AND GIRLS</h5>
        <p>Rs.3000</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "SNEAKER FOR WOMEN AND GIRLS",
      price: 3000,
      image: "/bag20.jpg"
    }])
  }
>
  Add to Cart
</button>
   
       </div>


</div>
</section>

);
}
export default Sneakers;