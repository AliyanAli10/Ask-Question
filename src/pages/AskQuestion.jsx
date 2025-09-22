import React, { useState, useEffect } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import "../pages/styles/AskQuestion.css"; 
import { Link } from "react-router-dom";
import logo from '../components/askquery-logo.png'; 

function AskQuestion() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [message, setMessage] = useState(""); 

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(saved);
  }, []);

  const modules = {
    toolbar: [
      ["bold", "italic"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "code-block", "image"],
    ],
  };

  const formats = ["bold","italic","list","bullet","link","code-block","image"];


  const handlePost = (e) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;

    const newPost = {
      id: Date.now(),
      title,
      details,
      likes: 0,
      comments: [],
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));

    setTitle("");
    setDetails("");

 
    setMessage("✅ Your question has been posted successfully!");
    setTimeout(() => setMessage(""), 3000); 
  };


  const handleLike = (id) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    );
    setPosts(updated);
    localStorage.setItem("posts", JSON.stringify(updated));
  };

  // ✅ Add Comment
  const handleAddComment = (id, text) => {
    if (!text.trim()) return;
    const updated = posts.map((p) =>
      p.id === id
        ? { ...p, comments: [...p.comments, { id: Date.now(), text }] }
        : p
    );
    setPosts(updated);
    localStorage.setItem("posts", JSON.stringify(updated));
  };

  // ✅ Save Edited Post
  const handleSaveEdit = () => {
    const updated = posts.map((p) =>
      p.id === editingPost.id ? editingPost : p
    );
    setPosts(updated);
    localStorage.setItem("posts", JSON.stringify(updated));
    setEditingPost(null);
  };

  return (
    <div className="ask-container">

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      <div className="info-section">
        <Link to="/" className="logo-link">
          <img src={logo} alt="AskQuery Logo" className="navbar-log" />
        </Link>
        <h2>Ask a question in Staging Ground</h2>
        <p>
          A private space to help new users write their first questions.{" "}
          <a href="https://stackoverflow.com/help/how-to-ask">Learn more</a>.
        </p>
      </div>


      <h2>Ask a Question</h2>
      <form onSubmit={handlePost} className="ask-form">
        <h3>Title</h3>
        <input
          type="text"
          placeholder="Enter your question title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="title-input"
        />
        <ReactQuill
          theme="snow"
          value={details}
          onChange={setDetails}
          modules={modules}
          formats={formats}
          placeholder="Write details of your problem..."
          className="editor"
        />

        <button type="submit" className="post-btn">Post Question</button>
      </form>


      <div className="posts">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={() => handleLike(post.id)}
            onAddComment={(text) => handleAddComment(post.id, text)}
            onEdit={() => setEditingPost(post)}
          />
        ))}
      </div>


      {editingPost && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Post</h3>
            <input
              type="text"
              value={editingPost.title}
              onChange={(e) =>
                setEditingPost({ ...editingPost, title: e.target.value })
              }
            />
            <ReactQuill
              theme="snow"
              value={editingPost.details}
              onChange={(val) =>
                setEditingPost({ ...editingPost, details: val })
              }
              modules={modules}
              formats={formats}
            />
            <div className="modal-actions">
              <button onClick={handleSaveEdit}>Save</button>
              <button onClick={() => setEditingPost(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PostCard({ post, onLike, onAddComment, onEdit }) {
  const [comment, setComment] = useState("");

  const handleComment = (e) => {
    e.preventDefault();
    onAddComment(comment);
    setComment("");
  };

  return (
    <div className="post-card">
      <h3>{post.title}</h3>
      <div
        className="post-details"
        dangerouslySetInnerHTML={{ __html: post.details }}
      />

      <div className="post-actions">
        <button onClick={onLike}>👍 Like ({post.likes})</button>
        <button onClick={onEdit}>✏️ Edit</button>
        <button onClick={() => navigator.clipboard.writeText(window.location.href)}>
          🔗 Share
        </button>
      </div>

      <div className="comments">
        <h4>Comments</h4>
        <ul>
          {post.comments.map((c) => (
            <li key={c.id}>{c.text}</li>
          ))}
        </ul>
        <form onSubmit={handleComment} className="comment-form">
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <button type="submit">Post</button>
        </form>
      </div>
    </div>
  );
}

export default AskQuestion;
