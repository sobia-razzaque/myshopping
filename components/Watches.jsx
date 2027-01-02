function Watches({cart,setCart}){
return(
    <section>
    <h2>FOR watches</h2>
    <div className="watches-container">
       <div className="watches-card">
        <img src="/bag22.jpg" alt="bag"/>
        <h5>NEW RHINSTONE GIRL WATCH</h5>
        <p>Rs.5000</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "NEW RHINSTONE GIRL WATCH",
      price: 5000,
      image: "/bag22.jpg"
    }])
  }
>
    Add to Cart
</button>
       </div>
       <div className="watches-card">
        <img src="/bag23.jpg" alt="bag"/>
        <h5>BRACELETE GIRL WATCH</h5>
        <p>Rs.3000</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "BRACELETE GIRL WATCH",
      price: 3000,
      image: "/bag23.jpg"
    }])
  }
>
    Add to Cart
</button>
       </div>
       <div className="watches-card">
        <img src="/bag24.jpg" alt="bag"/>
        <h5>ROSE GOLD ORNAMENT WATCH</h5>
        <p>Rs.3500</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "ROSE GOLD ORNAMENT WATCH",
      price: 3500,
      image: "/bag24.jpg"
    }])
  }
>
    Add to Cart
</button>
       </div>
       <div className="watches-card">
        <img src="/bag25.jpg" alt="bag"/>
        <h5>LUXURY WATCH</h5>
        <p>Rs.4900</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "LUXURY WATCH",
      price: 4900,
      image: "/bag25.jpg"
    }])
  }
>
    Add to Cart
</button>
   
       </div>
       <div className="watches-card">
        <img src="/bag26.jpg" alt="bag"/>
        <h5>SILVER WATCH</h5>
        <p>Rs.6500</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "SILVER WATCH",
      price: 6500,
      image: "/bag26.jpg"
    }])
  }
>
    Add to Cart
</button>
       </div>
       <div className="watches-card">
        <img src="/bag27.jpg" alt="bag"/>
        <h5>QUARTZ GIRL WATCH</h5>
        <p>Rs.1269</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "ROSE GOLD WATCH",
      price: 1269,
      image: "/bag27.jpg"
    }])
  }
>
    Add to Cart
</button>
       </div>
       <div className="watches-card">
        <img src="/bag28.jPG" alt="bag"/>
        <h5>ROSE GOLD WATCH</h5>
        <p>Rs.5000</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "FASHIONABLE SNEAKERS",
      price: 5000,
      image: "/bag28.jPG"
    }])
  }
>
    Add to Cart
</button>
   
       </div>
       <div className="watches-card">
        <img src="/bag29.jpg" alt="bag"/>
        <h5> GIRLS WATCH</h5>
        <p>Rs.3000</p>
         <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: " GIRLS WATCH",
      price: 3000,
      image: "/bag29.jpg"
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
export default Watches;
