function Card({ title, description }) {
  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        padding: "20px",
        borderRadius: "15px",
        width: "300px",
        margin: "20px auto",
        boxShadow: "0 0 20px rgba(0,255,255,0.3)",
      }}
    >
      <h2>{title}</h2>

      <p style={{ marginTop: "10px" }}>{description}</p>
    </div>
  );
}

export default Card;