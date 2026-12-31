
function Cart({ cart, setCart }) {

  const removeFromCart = (index) => {
    setCart(cart.filter((item, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="cart" className="cart-page">
      <h2>MY SHOPPING CART</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>Rs. {item.price}</p>

              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))}

          <h3>Total: Rs. {total}</h3>
        </>
      )}
    </section>
  );
}

export default Cart;
