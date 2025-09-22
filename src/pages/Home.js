import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../pages/styles/Home.css";

function Home() {
  const [posts, setPosts] = useState([]);

  
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(saved);
  }, []);

  const handleLike = (id) => {
    const updated = posts.map((p) =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    );
    setPosts(updated);
    localStorage.setItem("posts", JSON.stringify(updated));
  };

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

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to AskQuery</h1>
        <p>Ask questions, get answers, and share knowledge with the community.</p>
        <Link to="/ask" className="ask-btn">
          Ask a Question
        </Link>
      </section>


      <section className="posts-section">
        <h2>Recent Questions</h2>
        {posts.length === 0 ? (
          <p>No questions yet. Be the first to ask!</p>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={() => handleLike(post.id)}
              onAddComment={(text) => handleAddComment(post.id, text)}
            />
          ))
        )}
      </section>
    </div>
  );
}

function PostCard({ post, onLike, onAddComment }) {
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
        dangerouslySetInnerHTML={{ __html: post.details }}
        className="post-details"
      />

      {/* Post Actions */}
      <div className="post-actions">
        <button onClick={onLike}>👍 Like ({post.likes})</button>
      </div>

      {/* Comments */}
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

export default Home;
