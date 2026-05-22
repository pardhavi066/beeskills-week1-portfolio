import { useState } from "react";
import postsData from "./data/posts.json";

import PostCard from "./components/PostCard";
import SearchBar from "./components/SearchBar";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = postsData.filter((post) => {
    return (
      post.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || post.category === category)
    );
  });

  return (
    <div style={{ textAlign: "center" }}>
      <h1>React Blog UI</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {/* Filter Buttons */}
      <div>
        {["All", "React", "JS", "UI", "Backend"].map((cat) => (
          <button key={cat} onClick={() => setCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div>
        {filteredPosts.map((post) => (
          <PostCard
            key={post.id}
            title={post.title}
            category={post.category}
          />
        ))}
      </div>
    </div>
  );
}

export default App;