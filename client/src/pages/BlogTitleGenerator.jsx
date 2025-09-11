import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  FaPenFancy,
  FaCopy,
  FaLightbulb,
  FaRegLightbulb,
} from "react-icons/fa";

export default function BlogTitleGenerator() {
  const [keywords, setKeywords] = useState("");
  const [titles, setTitles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = async () => {
    if (!keywords.trim()) return;
    setLoading(true);
    setTitles([]);
    setCopiedIndex(null);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/aitools/blog-title-generator",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ description: keywords }),
        }
      );
      const data = await response.json();
      setTitles(data.titles || ["❌ No titles returned."]);
    } catch (err) {
      console.error(err);
      setTitles(["❌ Error generating titles."]);
    }

    setLoading(false);
  };

  const handleCopy = (title, index) => {
    navigator.clipboard.writeText(title);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-teal-50 to-blue-50">
      <Navbar />
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:py-16">
        {/* Hero Section */}
        <div className="text-center mb-12 mt-10">
          <div className="relative inline-block">
            <FaPenFancy className="text-6xl text-green-600 mx-auto mb-4 animate-bounce" />
            <div className="absolute -top-1 -right-1">
              <div className="relative">
                <div className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></div>
                <div className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></div>
              </div>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 bg-clip-text  bg-gradient-to-r from-green-600 to-teal-600">
            Blog Title Generator
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Turn your keywords into captivating blog titles that attract readers
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white p-6 rounded-2xl shadow-lg mb-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex flex-col sm:flex-row gap-4 items-stretch">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="e.g. AI, productivity, remote work, marketing strategies..."
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
                className="w-full p-4 pr-12 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all"
                disabled={loading}
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <FaLightbulb />
              </div>
            </div>
            <button
              onClick={handleGenerate}
              disabled={loading || !keywords.trim()}
              className={`px-8 py-4 rounded-xl text-white font-semibold shadow-md transition-all flex items-center justify-center gap-2 ${
                loading || !keywords.trim()
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600"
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
                  <FaPenFancy className="text-sm" />
                  Generate Titles
                </>
              )}
            </button>
          </div>
          {!keywords.trim() && (
            <p className="text-sm text-gray-500 mt-3 ml-1">
              Enter some keywords to generate titles
            </p>
          )}
        </div>

        {/* Titles List */}
        {titles.length > 0 && (
          <div className="bg-white p-6 rounded-2xl shadow-xl animate-fade-in border border-gray-100">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <FaPenFancy className="text-green-500" />
                Generated Titles
              </h2>
              <span className="text-sm text-gray-500">
                {titles.length} results
              </span>
            </div>

            <ul className="space-y-4">
              {titles.map((title, i) => (
                <li
                  key={i}
                  className="flex justify-between items-start p-4 rounded-xl border border-gray-100 hover:bg-green-50 transition-all duration-200 group"
                >
                  <div className="flex-1">
                    <span className="text-gray-800 font-medium">{title}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(title, i)}
                    className="ml-4 p-2 text-green-600 hover:text-green-800 hover:bg-green-100 rounded-lg transition-all flex items-center gap-1 text-sm"
                  >
                    <FaCopy className="text-sm" />
                    <span className="hidden sm:inline">
                      {copiedIndex === i ? "Copied!" : "Copy"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tips Section */}
        {!titles.length && !loading && (
          <div className="mt-12 bg-green-50 p-6 rounded-2xl border border-green-100">
            <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center gap-2">
              <FaRegLightbulb className="text-green-600" />
              Pro Tips for Better Results
            </h3>
            <ul className="text-gray-700 list-disc pl-5 space-y-2">
              <li>Use specific keywords related to your content</li>
              <li>
                Include your target audience if relevant (e.g., "for beginners")
              </li>
              <li>
                Add adjectives to make titles more compelling (e.g., "ultimate",
                "essential")
              </li>
              <li>
                Consider including numbers for listicles (e.g., "7 Ways to...")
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
