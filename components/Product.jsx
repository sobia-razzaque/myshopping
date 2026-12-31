function Products({cart,setCart}) {
return(
    <section id="products" className="products">
     <h4>OUR PRODUCTS</h4>
     <h2 className="hdn" >FOR BAGS</h2>
     
     <div className="product-container">
       <div className="product-card">
        <img src="/bag.jpg" alt="bag"/>
        <h5>PINK HAND BAG</h5>
        <p>Rs.2500</p>
       <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "PINK HAND BAG",
      price: 2500,
      image: "/bag.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag1.jpg" alt="bag"/>
        <h5>MULTIPLE BEGS</h5>
        <p>Rs.2000</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "MULTIPLE BEGS",
      price: 2000,
      image: "/bag1.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag12.jpg" alt="bag"/>
        <h5>LUXURY BAG</h5>
        <p>Rs.4000</p>
       <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "LUXURY BAG",
      price: 4000,
      image: "/bag12.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag3.jpg" alt="bag"/>
        <h5>HAND BAG</h5>
        <p>Rs.3500</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "HAND BAG",
      price: 3500,
      image: "/bag3.jpg"
    }])
  }
>
  Add to Cart
</button>
       </div>

       <div className="product-card">
        <img src="/bag4.jpg" alt="bag"/>
        <h5>NEW HAND BAG</h5>
        <p>Rs.2000</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: ">NEW HAND BAG",
      price: 2000,
      image: "/bag4.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag5.jpg" alt="bag"/>
        <h5>CASUALLY HAND BAG</h5>
        <p>Rs.2500</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "CASUALLY HAND BAG",
      price: 2500,
      image: "/bag5.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag6.jpg" alt="bag"/>
        <h5>WHITE HAND BAG</h5>
        <p>Rs.1500</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "WHITE HAND BAG",
      price: 1500,
      image: "/bag6.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag7.jpg" alt="bag"/>
        <h5>GREY HAND BAG</h5>
        <p>Rs.2500</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "GREY HAND BAG",
      price: 2500,
      image: "/bag7.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag8.jpg" alt="bag"/>
        <h5>STYLISH HAND BAG</h5>
        <p>Rs.3000</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "STYLISH HAND BAG",
      price: 3000,
      image: "/bag8.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

       <div className="product-card">
        <img src="/bag15.jpg" alt="bag"/>
        <h5>SIMPLE HAND BAG</h5>
        <p>Rs.1500</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "SIMPLE HAND BAG",
      price: 1500,
      image: "/bag15.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

        <div className="product-card">
        <img src="/bag14.jpg" alt="bag"/>
        <h5>BLACK HAND BAG</h5>
        <p>Rs.2000</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "BLACK HAND BAG",
      price: 2000,
      image: "/bag14.jpg"
    }])
  }
>
  Add to Cart
</button>

       </div>

        <div className="product-card">
        <img src="/bag13.jpg" alt="bag"/>
        <h5>MANUAL HAND BAG</h5>
        <p>Rs.2500</p>
        <button
  className="btn3"
  onClick={() =>
    setCart([...cart, {
      name: "MANUAL HAND BAG",
      price: 2500,
      image: "/bag13.jpg"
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
export default Products;