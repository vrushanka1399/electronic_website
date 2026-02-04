import React, { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const updateStorage = (items) => {
    setCart(items);
    localStorage.setItem("cart", JSON.stringify(items));
  };

  const removeItem = (index) => {
    const copy = [...cart];
    copy.splice(index, 1);
    updateStorage(copy);
  };

  const increaseQty = (index) => {
    const copy = [...cart];
    copy[index].qty += 1;
    updateStorage(copy);
  };

  const decreaseQty = (index) => {
    const copy = [...cart];
    if (copy[index].qty > 1) {
      copy[index].qty -= 1;
      updateStorage(copy);
    }
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (!cart.length) return <h2 style={{ padding: 20 }}>Cart is empty</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Cart</h2>

      {cart.map((item, i) => (
        <div
          key={i}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 15,
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <img src={item.image} width="100" alt="" />

          <div>
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            <div>
              <button onClick={() => decreaseQty(i)}>-</button>
              <span style={{ margin: "0 10px" }}>{item.qty}</span>
              <button onClick={() => increaseQty(i)}>+</button>
            </div>

            <br />

            <button onClick={() => removeItem(i)}>Remove</button>
          </div>
        </div>
      ))}

      <h3>Subtotal: ₹{subtotal}</h3>

      <button style={{ padding: 10, marginTop: 10 }}>Checkout</button>
    </div>
  );
}
