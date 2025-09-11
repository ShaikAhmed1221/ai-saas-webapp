import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, UserCircle, Trash2, LogOut } from "lucide-react";
import axios from "axios";
import Navbar from "../components/Navbar";

// History Card Component
function HistoryCard({ item, onDelete }) {
  const [showFullInput, setShowFullInput] = useState(false);
  const [showFullOutput, setShowFullOutput] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isImage = (text) =>
    typeof text === "string" &&
    (text.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i) ||
      text.startsWith("data:image"));

  const truncate = (text, length = 80) => {
    if (!text) return "";
    if (text.length <= length) return text;
    return text.slice(0, length) + "...";
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(item._id);
    setIsDeleting(false);
  };

  return (
    <div className="relative bg-white/95 backdrop-blur-md border border-white/30 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group overflow-hidden">
      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-purple-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 "></div>

      <div className="relative z-10">
        <h3 className="font-bold text-lg text-gray-800 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text ">
          {item.action}
        </h3>
        {item.tool && (
          <p className="text-sm text-gray-600 mt-2 px-2 py-1 bg-purple-50 rounded-md inline-block">
            <span className="font-semibold text-purple-700">Tool:</span>{" "}
            {item.tool}
          </p>
        )}
        {item.input && (
          <div className="mt-3">
            <span className="font-semibold text-sm text-gray-700">Input:</span>
            <div className="text-sm text-gray-600 mt-1 p-2 bg-gray-50 rounded-lg border border-gray-100">
              {showFullInput ? item.input : truncate(item.input)}
              {item.input.length > 80 && (
                <button
                  onClick={() => setShowFullInput(!showFullInput)}
                  className="text-blue-500 ml-2 text-xs font-medium hover:text-blue-700 transition-colors"
                >
                  {showFullInput ? "Show Less" : "Show More"}
                </button>
              )}
            </div>
          </div>
        )}
        {item.output && (
          <div className="mt-3">
            <span className="font-semibold text-sm text-gray-700">Output:</span>
            {isImage(item.output) ? (
              <div className="mt-2 rounded-lg overflow-hidden border border-gray-200 bg-gray-100 p-2">
                <img
                  src={item.output}
                  alt="Output"
                  className="max-h-48 w-full object-contain rounded-md"
                />
              </div>
            ) : (
              <div className="text-sm text-gray-600 mt-1 p-2 bg-gray-50 rounded-lg border border-gray-100">
                {showFullOutput ? item.output : truncate(item.output)}
                {item.output.length > 80 && (
                  <button
                    onClick={() => setShowFullOutput(!showFullOutput)}
                    className="text-blue-500 ml-2 text-xs font-medium hover:text-blue-700 transition-colors"
                  >
                    {showFullOutput ? "Show Less" : "Show More"}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
        <p className="text-xs text-gray-500 mt-3 flex items-center">
          <CalendarDays className="w-3 h-3 mr-1" />
          {new Date(item.createdAt).toLocaleString()}
        </p>
      </div>

      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className={`mt-4 self-end text-red-400 hover:text-red-600 transition-colors p-1.5 rounded-full hover:bg-red-50 ${
          isDeleting ? "opacity-50 cursor-not-allowed" : ""
        }`}
        title="Delete"
      >
        <Trash2 className="w-4 h-4" />
      </button>

      <div className="absolute inset-0 -z-10 opacity-5">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await axios.get(
        "http://localhost:5000/api/auth/profile",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setUser(response.data.user);
    } catch (err) {
      console.error(err);
      setError("Failed to load profile. Please login again.");
      localStorage.removeItem("token");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteHistory = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:5000/api/auth/history/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUser();
    } catch (err) {
      console.error(err);
      alert("Failed to delete history item.");
    }
  };

  const handleClearHistory = async () => {
    if (
      !window.confirm(
        "Are you sure you want to clear all history? This action cannot be undone."
      )
    ) {
      return;
    }

    const token = localStorage.getItem("token");
    try {
      await axios.delete("http://localhost:5000/api/auth/history", {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUser();
    } catch (err) {
      console.error(err);
      alert("Failed to clear history.");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center text-red-600 bg-white p-6 rounded-xl shadow-lg max-w-md">
          <p className="text-lg font-medium">{error}</p>
          <button
            onClick={() => navigate("/login")}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Go to Login
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 text-gray-800 px-4 sm:px-6 lg:px-16 py-16 animate-fadeIn">
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 sm:p-8 shadow-xl mb-12 border border-white/30 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-purple-200/30 blur-xl"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-blue-200/30 blur-xl"></div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left relative z-10">
            <div className="relative">
              <img
                src={
                  user.avatar ||
                  `https://ui-avatars.com/api/?name=${user.name}&background=random`
                }
                alt="Avatar"
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-md">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center">
                  <CalendarDays className="w-3 h-3 text-white" />
                </div>
              </div>
            </div>

            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                {user.name}
              </h1>
              <p className="text-gray-600 mt-2 text-lg">
                {user.bio || "AI enthusiast & creator"}
              </p>
              <p className="text-gray-600 mt-1 flex items-center justify-center sm:justify-start">
                <span className="mr-2">📧</span> {user.email}
              </p>

              {/* Enhanced Logout Button */}
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  navigate("/login");
                }}
                className="group relative mt-4 px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:from-red-600 hover:to-orange-600 transition-all duration-300 overflow-hidden flex items-center justify-center gap-2"
              >
                {/* Shine effect */}
                <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 group-hover:animate-shine"></span>
                {/* Button content */}
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>

              <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700 rounded-full text-sm font-medium shadow-sm border border-purple-100">
                <CalendarDays className="w-4 h-4" />
                Joined on {new Date(user.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        <section className="mb-16">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-xl">
                <UserCircle className="w-6 h-6 text-purple-600" />
              </div>
              Activity History
            </h2>

            {user.history && user.history.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="flex items-center gap-2 text-red-500 bg-white px-4 py-2 rounded-xl shadow-md hover:bg-red-50 hover:shadow-lg transition-all duration-300 border border-red-100 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
                Clear All History
              </button>
            )}
          </div>

          {user.history && user.history.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {user.history.map((item) => (
                <HistoryCard
                  key={item._id}
                  item={item}
                  onDelete={handleDeleteHistory}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 text-center border border-white/30 shadow-xl">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <UserCircle className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No activity yet
              </h3>
              <p className="text-gray-500">
                Your AI tool usage history will appear here
              </p>
              <button
                onClick={() => navigate("/")}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Explore Tools
              </button>
            </div>
          )}
        </section>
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
        @keyframes shine {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }
        .animate-shine {
          animation: shine 1.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
