import { useParams, useNavigate, Link } from "react-router-dom";
import { Post } from "../types/Post";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function PostDetail({ posts, setPosts }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết.</p>;

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter(p => p.id !== post.id));
      navigate("/");
    }
  };

  return (
    <div className="detail">
      <h2>{post.title}</h2>
      <p><b>Tác giả:</b> {post.author}</p>
      <p><i>Ngày đăng: {post.date}</i></p>
      <img src={post.thumbnail} alt={post.title} />
      <p>{post.content}</p>
      <div className="buttons">
        <Link to={`/posts/edit/${post.id}`} className="btn">Chỉnh sửa</Link>
        <button onClick={handleDelete} className="btn delete">Xóa</button>
        <button onClick={() => navigate("/")} className="btn">Quay lại</button>
      </div>
    </div>
  );
}export {};

