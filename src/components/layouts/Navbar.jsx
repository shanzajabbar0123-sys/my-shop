function Navbar() {
  return (
    <nav style={{ background: "black", color: "white", padding: "15px", display: "flex", justifyContent: "space-between" }}>
      <h2>My Shop</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Shop</a>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Cart</a>
      </div>
    </nav>
  );
}

export default Navbar;