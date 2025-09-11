import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Users } from "lucide-react";

export default function Community() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/community/posts");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return alert("Fill all fields");

    setSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/api/community/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: "Anonymous", // replace with logged-in user info
          title,
          content,
        }),
      });
      const data = await res.json();
      if (!res.ok) alert(data.message || "Failed to create post");
      else {
        setTitle("");
        setContent("");
        fetchPosts(); // refresh posts
      }
    } catch (err) {
      console.error(err);
      alert("Server error creating post");
    }

    setSubmitting(false);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-green-100 overflow-hidden">
      <div className="absolute top-0 left-0 w-40 h-40 bg-indigo-300 rounded-full opacity-30 blur-2xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-green-300 rounded-full opacity-30 blur-2xl animate-pulse"></div>

      <Navbar />

      <div className="max-w-6xl mx-auto py-20 px-6 relative z-10">
        {/* Hero */}
        <div className="text-center mb-12 mt-10">
          <Users className="mx-auto text-purple-600 w-12 h-12 mb-4 animate-bounce" />
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            Community
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Explore posts, discussions, and shared AI creations from our amazing
            community.
          </p>
        </div>

        {/* Create Post Form */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Create a Post
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
            />
            <textarea
              rows="4"
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 resize-none"
            ></textarea>
            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3 text-white rounded-lg font-semibold ${
                submitting ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-500"
              }`}
            >
              {submitting ? "Posting..." : "Post"}
            </button>
          </form>
        </div>

        {/* Posts */}
        {loading ? (
          <p className="text-center text-gray-700">Loading posts...</p>
        ) : posts.length === 0 ? (
          <p className="text-center text-gray-700">No posts yet.</p>
        ) : (
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 animate-fadeIn"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={
                      post.avatar ||
                      `https://api.dicebear.com/7.x/thumbs/svg?seed=${post.author}`
                    }
                    alt="User Avatar"
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h2 className="font-semibold text-lg text-gray-800">
                      {post.title}
                    </h2>
                    <p className="text-sm text-gray-500">
                      by {post.author} •{" "}
                      {new Date(post.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{post.content}</p>
                <div className="flex gap-2 flex-wrap">
                  {post.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1 text-sm rounded-full ${
                        tag === "AI"
                          ? "bg-indigo-100 text-indigo-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-in-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
