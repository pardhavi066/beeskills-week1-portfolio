import { useState } from "react";

function Form() {

  const [name, setName] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "12px",
          width: "250px",
          borderRadius: "10px",
          border: "none",
        }}
      />

      <h3 style={{ marginTop: "20px", color: "white" }}>
        Welcome {name}
      </h3>

    </div>
  );
}

export default Form;