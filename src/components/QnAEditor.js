// React Q&A Editor — single-file component
// Features:
// - Text editor to post questions
// - Posts display with like and comment functionality
// - LocalStorage persistence
// - Tailwind CSS for styling
// Usage:
// - Drop this file into a React app (e.g. in src/components/QnAEditor.jsx)
// - Ensure Tailwind CSS is configured in your project
// - Import and render <QnAEditor /> where you want the editor to appear

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOCAL_STORAGE_KEY = "qna_posts_v1";

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export default function QnAEditor() {
  const [posts, setPosts] = useState([]);
  const [editor, setEditor] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) setPosts(JSON.parse(raw));
    } catch (e) {
      console.error("failed loading posts", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posts));
    } catch (e) {
      console.error("failed saving posts", e);
    }
  }, [posts]);

  function handlePost() {
    const trimmed = editor.trim();
    if (!trimmed) {
      setError("Please write a question before posting.");
      return;
    }
    if (trimmed.length > 1000) {
      setError("Question is too long (max 1000 characters).");
      return;
    }

    const newPost = {
      id: uid(),
      content: trimmed,
      createdAt: new Date().toISOString(),
      likes: 0,
      liked: false,
      comments: [],
    };

    setPosts((p) => [newPost, ...p]);
    setEditor("");
    setError("");
  }

  function toggleLike(postId) {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const liked = !p.liked;
        return { ...p, liked, likes: liked ? p.likes + 1 : Math.max(0, p.likes - 1) };
      })
    );
  }

  function addComment(postId, text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const comment = { id: uid(), text: trimmed, createdAt: new Date().toISOString() };
        return { ...p, comments: [...p.comments, comment] };
      })
    );
  }

  function removePost(postId) {
    if (!confirm("Remove this question?")) return;
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  }

  return (
    <div className="max-w-3xl mx-auto my-8 p-4">
      <div className="bg-white shadow-md rounded-2xl p-5">
        <h2 className="text-2xl font-semibold mb-2">Ask a question</h2>
        <p className="text-sm text-gray-500 mb-4">Write your question and press Post — everyone can like and comment.</p>

        <textarea
          value={editor}
          onChange={(e) => setEditor(e.target.value)}
          rows={4}
          className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          placeholder="Type your question here..."
        />

        <div className="flex items-center justify-between mt-3">
          <div className="text-sm text-gray-500">{editor.length}/1000</div>
          <div className="flex items-center gap-2">
            {error && <div className="text-sm text-red-500 mr-2">{error}</div>}
            <button
              onClick={handlePost}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
            >
              Post
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-medium mb-3">Questions</h3>

        <AnimatePresence>
          {posts.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-500"
            >
              No questions yet — be the first to ask!
            </motion.div>
          )}

          {posts.map((post) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="bg-white shadow rounded-2xl p-4 mb-4"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="whitespace-pre-wrap">{post.content}</p>
                  <div className="text-xs text-gray-400 mt-2">{new Date(post.createdAt).toLocaleString()}</div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`px-3 py-1 rounded-full border ${post.liked ? "bg-red-50 border-red-300" : "bg-white"}`}
                    >
                      ❤️ {post.likes}
                    </button>
                    <button
                      onClick={() => removePost(post.id)}
                      className="px-2 py-1 text-sm text-gray-500 hover:text-red-600"
                      title="Delete question"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              <hr className="my-3" />

              <CommentsBlock post={post} onAddComment={addComment} />
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function CommentsBlock({ post, onAddComment }) {
  const [text, setText] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(post.id, text);
    setText("");
  }

  return (
    <div>
      <div className="mb-2">
        {post.comments.length === 0 ? (
          <div className="text-sm text-gray-400">No comments yet — be the first to reply.</div>
        ) : (
          <div className="space-y-2">
            {post.comments.map((c) => (
              <div key={c.id} className="bg-gray-50 rounded-lg p-2">
                <div className="text-sm">{c.text}</div>
                <div className="text-xs text-gray-400 mt-1">{new Date(c.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button type="submit" className="px-3 py-2 bg-gray-100 rounded-lg">Reply</button>
      </form>
    </div>
  );
}
