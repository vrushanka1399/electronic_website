import React, { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const removeItem = (i) => {
    const updated = [...cart];
    updated.splice(i, 1);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const checkout = () => {
  const user = localStorage.getItem("user");

  if (!user) {
    alert("please login to order Product");
  } else {
    alert("Order placed (dummy)");
  }
};


  return (
    <div style={{ padding: 20 }}>
      <h2>Cart</h2>

      {cart.map((item, index) => (
        <div key={index} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <img src={item.image} width="100" />
          <h4>{item.name}</h4>
          <p>₹{item.price}</p>
          <button onClick={() => removeItem(index)}>Remove</button>
          <button onClick={checkout}>Checkout</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
