export default function Header() {
  return (
    <header style={headerStyle}>
      <div>
        <h1 style={{ margin: 0 }}>Shoplane</h1>
        <p style={{ margin: 0, fontSize: 12, color: "#666" }}>Curated picks</p>
      </div>

      <div>
        <input
          placeholder="Search products..."
          style={{
            padding: "8px 12px",
            borderRadius: 8,
            border: "1px solid #ddd",
          }}
        />
      </div>
    </header>
  );
}

const headerStyle = {
  maxWidth: "1200px",
  margin: "20px auto",
  padding: "0 16px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};
