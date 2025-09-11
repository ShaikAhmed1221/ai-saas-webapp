import { useState } from "react";
import Navbar from "../components/Navbar";
import { FaMagic, FaCopy, FaRobot } from "react-icons/fa";

export default function ArticleGenerator() {
  const [topic, setTopic] = useState("");
  const [article, setArticle] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setArticle("");
    setCopied(false);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/aitools/article-generator",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ topic }),
        }
      );

      const data = await response.json();
      setArticle(data.result || "❌ No result returned.");
    } catch (err) {
      console.error(err);
      setArticle("❌ Error generating article.");
    }

    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(article);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:py-20">
        {/* Hero Section */}
        <div className="text-center mb-12 mt-8">
          <div className="relative inline-block">
            <FaMagic className="text-6xl text-indigo-500 mx-auto mb-4 animate-pulse" />
            <div className="absolute -top-1 -right-1">
              <div className="relative">
                <div className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-purple-400 opacity-75"></div>
                <div className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></div>
              </div>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 bg-clip-text  bg-gradient-to-r from-indigo-600 to-purple-600">
            AI Article Generator
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Transform your ideas into well-crafted articles with AI magic
          </p>
        </div>

        {/* Input & Button Card */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col sm:flex-row gap-4 items-stretch">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Enter your topic..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
                className="w-full p-4 pr-12 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                disabled={loading}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <FaRobot />
              </div>
            </div>
            <button
              onClick={handleGenerate}
              disabled={loading || !topic.trim()}
              className={`px-8 py-4 rounded-xl text-white font-semibold shadow-md transition-all flex items-center justify-center gap-2 ${
                loading || !topic.trim()
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
              }`}
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Generating...
                </>
              ) : (
                <>
                  <FaMagic className="text-sm" />
                  Generate
                </>
              )}
            </button>
          </div>
          {!topic.trim() && (
            <p className="text-sm text-gray-500 mt-3 ml-1">
              Please enter a topic to generate content
            </p>
          )}
        </div>

        {/* Article Output Card */}
        {article && (
          <div className="bg-white p-6 rounded-2xl shadow-xl animate-fade-in border border-gray-100">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <FaMagic className="text-indigo-500" />
                Generated Article
              </h2>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 transition-colors"
              >
                <FaCopy />
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <div className="whitespace-pre-line">{article}</div>
            </div>
          </div>
        )}

        {/* Tips Section */}
        {!article && !loading && (
          <div className="mt-12 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
            <h3 className="text-lg font-semibold text-indigo-800 mb-3 flex items-center gap-2">
              <FaMagic className="text-indigo-600" />
              Pro Tips
            </h3>
            <ul className="text-gray-600 list-disc pl-5 space-y-2">
              <li>Be specific with your topic for better results</li>
              <li>
                You can include keywords or context about your desired tone
              </li>
              <li>
                Try different phrasings if you're not getting the desired output
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Animations */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.7s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
