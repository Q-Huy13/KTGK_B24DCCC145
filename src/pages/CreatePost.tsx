import { Post } from "../types/Post";
import PostForm from "../components/PostForm";
import { useNavigate } from "react-router-dom";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function CreatePost({ posts, setPosts }: Props) {
  const navigate = useNavigate();

  const handleSubmit = (newPost: Post) => {
    setPosts([...posts, newPost]);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  return (
    <div>
      <h2>📝 Tạo bài viết mới</h2>
      <PostForm onSubmit={handleSubmit} onCancel={() => navigate("/")} />
    </div>
  );
}
