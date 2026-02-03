import React, { useEffect, useState } from "react";
import { BASE_URL } from "../services/firebaseApi";
import { useParams } from "react-router-dom";

function Product() {
  const [products, setProducts] = useState([]);
  const { slug } = useParams(); // category from URL

  const addToCart = (product) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart");
};


  useEffect(() => {
    fetch(`${BASE_URL}/products`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.documents) return;

        const list = data.documents.map((doc) => ({
          name: doc.fields.name?.stringValue || "",
          image: doc.fields.image?.stringValue || "",
          price: doc.fields.price?.integerValue || "",
          category: doc.fields.category?.stringValue || ""
        }));

        // filter by category
        const filtered = slug
          ? list.filter((p) => p.category === slug)
          : list;

        setProducts(filtered);
      });
  }, [slug]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((item, index) => (
  <div
    key={index}
    style={{
      border: "1px solid #ccc",
      padding: "10px",
      width: "200px",
    }}
  >
    <img src={item.image} alt="" style={{ width: "100%" }} />

    <h4>{item.name}</h4>

    <p>₹{item.price}</p>

    <button onClick={() => addToCart(item)}>Add to Cart</button>
  </div>
))}

      </div>
    </div>
  );
}

export default Product;
