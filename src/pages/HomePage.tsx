import { Post } from "../types/Post";
import PostCard from "../components/PostCard";
import { Link } from "react-router-dom";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

export default function HomePage({ posts, setPosts }: Props) {
  const handleDelete = (id: number) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div className="home">
      <h2>Tổng số bài viết: {posts.length}</h2>
      <Link to="/create" className="btn">+ Viết bài mới</Link>
      <div className="grid">
        {posts.map(post => (
          <PostCard key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
