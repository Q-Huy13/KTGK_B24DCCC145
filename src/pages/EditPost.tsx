import { useParams, useNavigate } from "react-router-dom";
import { Post } from "../types/Post";
import PostForm from "../components/PostForm";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function EditPost({ posts, setPosts }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết.</p>;

  const handleSubmit = (updatedPost: Post) => {
    const updatedPosts = posts.map(p => (p.id === post.id ? updatedPost : p));
    setPosts(updatedPosts);
    alert("Cập nhật thành công!");
    navigate(`/posts/${post.id}`);
  };

  return (
    <div>
      <h2>✏️ Chỉnh sửa bài viết</h2>
      <PostForm onSubmit={handleSubmit} onCancel={() => navigate(`/posts/${post.id}`)} existingPost={post} />
    </div>
  );
}
