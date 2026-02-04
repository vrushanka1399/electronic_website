import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../services/firebaseApi";

export default function Product() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/products`)
      .then((res) => res.json())
      .then((data) => {
        const items = data.documents.map((doc) => ({
          name: doc.fields.name.stringValue,
          price: Number(doc.fields.price.integerValue),
          image: doc.fields.image.stringValue,
          category: doc.fields.category.stringValue,
        }));

        setProducts(items.filter((p) => p.category === slug));
      });
  }, [slug]);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const index = cart.findIndex((x) => x.name === product.name);

    if (index >= 0) {
      cart[index].qty += 1;
    } else {
      cart.push({
        ...product,
        qty: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Products</h2>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {products.map((p, i) => (
          <div
            key={i}
            style={{ border: "1px solid #ccc", padding: 10, width: 200 }}
          >
            <img src={p.image} width="100%" alt="" />

            <h4>{p.name}</h4>

            <p>₹{p.price}</p>

            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
