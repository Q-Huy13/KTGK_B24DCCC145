import { useState, useEffect } from "react";
import { Post } from "../types/Post";

interface Props {
  onSubmit: (post: Post) => void;
  onCancel: () => void;
  existingPost?: Post;
}

export default function PostForm({ onSubmit, onCancel, existingPost }: Props) {
  const [title, setTitle] = useState(existingPost?.title || "");
  const [author, setAuthor] = useState(existingPost?.author || "");
  const [thumbnail, setThumbnail] = useState(existingPost?.thumbnail || "");
  const [content, setContent] = useState(existingPost?.content || "");
  const [category, setCategory] = useState(existingPost?.category || "Công nghệ");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.length < 10 || author.length < 3 || content.length < 50) {
      alert("Vui lòng nhập đúng yêu cầu (Tiêu đề ≥ 10 ký tự, Tác giả ≥ 3, Nội dung ≥ 50).");
      return;
    }

    const post: Post = {
      id: existingPost?.id || Date.now(),
      title,
      author,
      thumbnail,
      content,
      category,
      date: existingPost?.date || new Date().toISOString().split("T")[0],
    };

    onSubmit(post);
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <input placeholder="Tiêu đề" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Tác giả" value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder="Ảnh thumbnail (URL)" value={thumbnail} onChange={e => setThumbnail(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Hoạt Hình</option>
        <option>Anime</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Du Lịch</option>
        <option>Khác</option>
      </select>
      <textarea rows={10} placeholder="Nội dung bài viết..." value={content} onChange={e => setContent(e.target.value)} />
      <div className="buttons">
        <button type="submit" className="btn">Lưu bài viết</button>
        <button type="button" className="btn cancel" onClick={onCancel}>Hủy</button>
      </div>
    </form>
  );
}
