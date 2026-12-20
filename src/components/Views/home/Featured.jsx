
import React from "react";

const Featured = () => {
  const products = [
    { id: 1, name: "Smart Watch Pro", price: "Rs. 4,500", tag: "Best Seller" },
    { id: 2, name: "Wireless Earbuds", price: "Rs. 2,800", tag: "New Arrival" },
    { id: 3, name: "Leather Backpack", price: "Rs. 3,200", tag: "Trending" },
  ];

  return (
    <section style={{ padding: "20px" }}>
      <h2>Featured Products</h2>
      <div className="products-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <span style={{ fontSize: "12px", backgroundColor: "#dbeafe", color: "#1e40af", padding: "4px 10px", borderRadius: "12px", fontWeight: "600" }}>
              {item.tag}
            </span>
            <h3 style={{ marginTop: "12px" }}>{item.name}</h3>
            <p className="product-price">{item.price}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Featured;