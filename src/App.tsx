import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import PostDetail from "./pages/PostDetail";
import CreatePost from "./pages/CreatePost";
import EditPost from "./pages/EditPost";
import { useState } from "react";
import { Post } from "./types/Post";
import "./App.css";

function App() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Khám phá AI trong giáo dục",
      author: "Nguyễn Văn A",
      thumbnail: "https://placehold.co/300x200",
      content: "Trí tuệ nhân tạo đang thay đổi cách dạy và học trên toàn cầu...",
      category: "Công nghệ",
      date: "2025-10-20",
    },
    {
      id: 2,
      title: "Ẩm thực đường phố Hà Nội",
      author: "Lê Thu Hằng",
      thumbnail: "https://placehold.co/300x200",
      content: "Ẩm thực đường phố là nét văn hóa đặc trưng của Thủ đô...",
      category: "Ẩm thực",
      date: "2025-10-18",
    },
  ]);

  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage posts={posts} setPosts={setPosts} />} />
          <Route path="/create" element={<CreatePost posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} setPosts={setPosts} />} />
          <Route path="/posts/edit/:id" element={<EditPost posts={posts} setPosts={setPosts} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
