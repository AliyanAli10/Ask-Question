import React, { useState, useRef } from 'react';
import './Post.css';
import htmlimg from './htmlimg.jpg'; 

const Post = () => {
  const [likes, setLikes] = useState(0);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [showEmojis, setShowEmojis] = useState(false);
  const [selectedReaction, setSelectedReaction] = useState('👍');
  const timerRef = useRef(null);

  const handleLikeClick = () => {
    setLikes((prev) => prev + 1);
    setSelectedReaction('👍');
  };

  const handleLongPressStart = () => {
    timerRef.current = setTimeout(() => {
      setShowEmojis(true);
    }, 600);
  };

  const handleLongPressEnd = () => {
    clearTimeout(timerRef.current);
  };

  const handleEmojiSelect = (emoji) => {
    setSelectedReaction(emoji);
    setShowEmojis(false);
    setLikes((prev) => prev + 1);
  };

  const toggleCommentBox = () => {
    setShowCommentBox((prev) => !prev);
  };

  return (
    <div className="post-card">
      <h2 className="post-text">What is HTML?</h2>
      <ul>
        <li>HTML stands for Hyper Text Markup Language</li>
        <li>HTML describes the structure of a Web page</li>
        <li>HTML consists of a series of elements</li>
      </ul>
      <h3>A Simple HTML Document</h3>
      <img src={htmlimg} alt="HTML Document" className="imgg" />

      <div className="post-actions">
        <div
          className="like-button"
          onClick={handleLikeClick}
          onMouseDown={handleLongPressStart}
          onMouseUp={handleLongPressEnd}
          onTouchStart={handleLongPressStart}
          onTouchEnd={handleLongPressEnd}
        >
          {selectedReaction} Like ({likes})
        </div>

        <div className="comment-button" onClick={toggleCommentBox}>
          💬 Comment
        </div>
      </div>

      {showEmojis && (
        <div className="emoji-panel">
          {['❤️', '😂', '😮', '😢', '😡'].map((emoji) => (
            <span key={emoji} onClick={() => handleEmojiSelect(emoji)}>
              {emoji}
            </span>
          ))}
        </div>
      )}

      {showCommentBox && (
        <div className="comment-box">
          <textarea placeholder="Write a comment..."></textarea>
          <button>Post</button>
        </div>
      )}
    </div>
  );
};

export default Post;
