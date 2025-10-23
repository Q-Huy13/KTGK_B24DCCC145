import React from "react";
import { Link } from "react-router-dom";
import { Post } from "./PostList";

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
    }
  };

  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition overflow-hidden bg-white">
      <img
        src={post.thumbnail}
        alt={post.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold mb-2">{post.title}</h2>
        <p className="text-sm text-gray-500 mb-1">Tác giả: {post.author}</p>
        <p className="text-sm text-gray-400 mb-2">Ngày đăng: {post.date}</p>
        <p className="text-gray-700 mb-3">
          {post.content.slice(0, 100)}...
        </p>
        <div className="flex justify-between items-center">
          <Link
            to={`/posts/${post.id}`}
            className="text-blue-600 hover:underline"
          >
            Đọc thêm →
          </Link>
          <button
            onClick={handleDelete}
            className="text-red-500 hover:underline"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
