import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BASE_URL } from "../services/firebaseApi";

export default function Category() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/categories`)
      .then(res => res.json())
      .then(data => {
        const arr = data.documents.map(doc => ({
          name: doc.fields.name.stringValue,
          slug: doc.fields.slug.stringValue
        }));

        setCategories(arr);
      });
  }, []);

  return (
    <div style={{ padding: 20 }}>
      {categories.map((c, i) => (
        <Link key={i} to={`/category/${c.slug}`}>
          <button style={{ margin: 10 }}>{c.name}</button>
        </Link>
      ))}
    </div>
  );
}
