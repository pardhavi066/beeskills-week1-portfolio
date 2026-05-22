function Button({ text }) {
  return (
    <button
      style={{
        padding: "12px 20px",
        background: "cyan",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        marginTop: "10px",
      }}
    >
      {text}
    </button>
  );
}

export default Button;