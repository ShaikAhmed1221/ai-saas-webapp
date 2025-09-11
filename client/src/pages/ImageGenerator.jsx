import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  FaImage,
  FaCopy,
  FaPalette,
  FaMagic,
  FaDownload,
} from "react-icons/fa";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const styles = ["Realistic", "Cartoon", "Anime", "Oil Painting", "Sketch"];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setImage("");
    setError("");
    setCopied(false);

    try {
      if (!token) {
        setError("Please login first.");
        setLoading(false);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/aitools/image-generator",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ prompt, style }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to generate image.");
      } else {
        setImage(data.image);
      }
    } catch (err) {
      console.error(err);
      setError("Error generating image.");
    }

    setLoading(false);
  };

  const handleCopy = (img) => {
    if (img) {
      navigator.clipboard.writeText(img);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (image) {
      const link = document.createElement("a");
      link.href = image;
      link.download = `ai-generated-${style.toLowerCase()}-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />
      <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12 mt-10">
          <div className="relative inline-block">
            <div className="absolute -inset-3 bg-gradient-to-r from-indigo-400 to-purple-500 blur opacity-30 rounded-full"></div>
            <div className="relative bg-white p-6 rounded-full shadow-lg">
              <FaImage className="text-5xl text-indigo-600 mx-auto" />
            </div>
          </div>
          <h1 className="mt-6 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
            AI Image Generator
          </h1>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your imagination into stunning visuals with AI magic
          </p>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Style Selection */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-center mb-4">
              <FaPalette className="text-purple-500 mr-2" />
              <h2 className="text-lg font-semibold text-gray-800">Art Style</h2>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {styles.map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 flex items-center ${
                    style === s
                      ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200 transform -translate-y-0.5"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Input Section */}
          <div className="p-6 bg-gray-50">
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <div className="flex-1 relative w-full">
                <textarea
                  placeholder="Describe your image... (e.g. A mystical forest with glowing mushrooms and fairies)"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={3}
                  className="w-full p-4 rounded-xl border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-gray-400 resize-none"
                />
                <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                  {prompt.length}/500
                </div>
              </div>
              <button
                onClick={handleGenerate}
                disabled={loading}
                className={`px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg hover:shadow-indigo-200/50 hover:scale-[1.02]"
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-t-2 border-r-2 border-white rounded-full animate-spin"></div>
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

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200 text-center">
                {error}
              </div>
            )}
          </div>

          {/* Generated Image */}
          {image && (
            <div className="p-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <FaImage className="text-indigo-500 mr-2" />
                  Your Generated Image
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(image)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                  >
                    <FaCopy className="text-sm" />
                    {copied ? "Copied!" : "Copy URL"}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-lg transition-colors"
                  >
                    <FaDownload className="text-sm" />
                    Download
                  </button>
                </div>
              </div>
              <div className="relative group">
                <img
                  src={image}
                  alt="Generated"
                  className="w-full max-h-[70vh] object-contain rounded-2xl shadow-lg border border-gray-200"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300 rounded-2xl"></div>
              </div>
              <div className="mt-4 text-center text-sm text-gray-500">
                Generated in {style} style
              </div>
            </div>
          )}
        </div>

        {/* Tips */}
        {!image && !loading && (
          <div className="mt-8 p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
            <h3 className="font-semibold text-indigo-800 mb-3 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Pro Tips for Better Results
            </h3>
            <ul className="text-sm text-indigo-600 list-disc pl-5 space-y-1">
              <li>Be specific with details like colors, setting, and mood</li>
              <li>Mention the composition (close-up, wide shot, etc.)</li>
              <li>Include artistic references if you have any</li>
            </ul>
          </div>
        )}
      </div>

      {/* Animation */}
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
