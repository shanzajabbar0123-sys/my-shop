
import { useState, useEffect } from "react";
import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getDocs(collection(db, "products"))
      .then((snapshot) => {
        setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome to My-Shop 🛍️</h1>
        <p style={{ marginBottom: "20px" }}>Best quality products at unbeatable prices.</p>
        <Link to="/dashboard" className="btn btn-warning">Manage Shop Products</Link>
      </div>

      <h2>Latest Products</h2>
      {products.length === 0 ? (
        <p style={{ marginTop: "10px" }}>No products yet. Go to "Manage Products" to add some!</p>
      ) : (
        <div className="grid">
          {products.map((item) => (
            <div key={item.id} className="card">
              <h3>{item.name}</h3>
              <p style={{ color: "#64748b" }}>{item.category || "General"}</p>
              <p className="price">Rs. {item.price}</p>
              <button className="btn btn-primary">Buy Now</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
