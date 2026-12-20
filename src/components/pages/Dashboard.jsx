
import { useState, useEffect } from "react";
import { db } from "../../config/firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

const Dashboard = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const productsCollection = collection(db, "products");

  // READ: Firestore se products lana
  const fetchProducts = () => {
    getDocs(productsCollection)
      .then((snapshot) => {
        const list = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data()
        }));
        setProducts(list);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // CREATE & UPDATE: Naya product add ya purana update karna
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price) return alert("Please enter product name and price!");

    if (editId) {
      const productDoc = doc(db, "products", editId);
      updateDoc(productDoc, { name, price, category })
        .then(() => {
          alert("Product Updated!");
          setName("");
          setPrice("");
          setCategory("");
          setEditId(null);
          fetchProducts();
        })
        .catch((error) => alert(error.message));
    } else {
      addDoc(productsCollection, { name, price, category })
        .then(() => {
          alert("Product Added to My-Shop!");
          setName("");
          setPrice("");
          setCategory("");
          fetchProducts();
        })
        .catch((error) => alert(error.message));
    }
  };

  // Edit button click karne par form fill karna
  const handleEdit = (item) => {
    setName(item.name);
    setPrice(item.price);
    setCategory(item.category || "");
    setEditId(item.id);
  };

  // DELETE: Product delete karna
  const handleDelete = (id) => {
    const productDoc = doc(db, "products", id);
    deleteDoc(productDoc)
      .then(() => {
        alert("Product Deleted!");
        fetchProducts();
      })
      .catch((error) => alert(error.message));
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: "20px" }}>My-Shop Inventory (Firestore CRUD)</h2>

      <form onSubmit={handleSubmit} className="crud-form">
        <input
          type="text"
          placeholder="Product Name (e.g. Nike Shoes)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price in Rs (e.g. 4500)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="text"
          placeholder="Category (e.g. Footwear)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <div className="grid">
        {products.map((item) => (
          <div key={item.id} className="card">
            <div>
              <h3>{item.name}</h3>
              <p style={{ color: "#64748b", fontSize: "14px" }}>{item.category || "General"}</p>
              <p className="price">Rs. {item.price}</p>
            </div>
            <div className="card-actions">
              <button onClick={() => handleEdit(item)} className="btn btn-warning">Edit</button>
              <button onClick={() => handleDelete(item.id)} className="btn btn-danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
