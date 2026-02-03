import React, { useEffect, useState } from "react";
import { BASE_URL } from "../services/firebaseApi";
import { Link } from "react-router-dom";

function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/categories`)
      .then(res => res.json())
      .then(data => {
        const list = data.documents.map(doc => ({
          id: doc.name.split("/").pop(),
          name: doc.fields.name.stringValue,
          slug: doc.fields.slug.stringValue
        }));

        setCategories(list);
      });
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Categories</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        {categories.map(cat => (
          <Link
            key={cat.id}
            to={`/category/${cat.slug}`}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              textDecoration: "none"
            }}
          >
            {cat.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
