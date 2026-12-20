
import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section style={{ padding: "60px 20px", backgroundColor: "#F3F4F6", textAlign: "center" }}>
      <h1 style={{ fontSize: "36px", color: "#111827" }}>Welcome to My-Shop</h1>
      <p style={{ fontSize: "18px", color: "#4B5563", maxWidth: "600px", margin: "15px auto" }}>
        Shop the latest trends, gadgets, and lifestyle products with fast home delivery.
      </p>
      <Link to="/register" style={{ display: "inline-block", marginTop: "15px", padding: "12px 25px", backgroundColor: "#1E88E5", color: "white", textDecoration: "none", borderRadius: "6px" }}>
        Start Shopping
      </Link>
    </section>
  );
};

export default Hero;