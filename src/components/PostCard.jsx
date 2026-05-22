function PostCard({ title, category }) {
  return (
    <div style={{
      padding: "15px",
      margin: "10px",
      border: "1px solid cyan",
      borderRadius: "10px"
    }}>
      <h3>{title}</h3>
      <p>{category}</p>
    </div>
  );
}

export default PostCard;