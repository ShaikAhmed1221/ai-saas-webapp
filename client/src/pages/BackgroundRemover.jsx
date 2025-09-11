import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import { FaMagic, FaImage, FaDownload, FaCloudUploadAlt } from "react-icons/fa";

export default function BackgroundRemover() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const dropRef = useRef(null);

  // Handle file selection
  const handleFile = (selectedFile) => {
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const handleFileChange = (e) => handleFile(e.target.files[0]);

  // Handle drag & drop events
  const handleDragOver = (e) => {
    e.preventDefault();
    dropRef.current.classList.add("ring-2", "ring-yellow-400", "bg-yellow-50");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    dropRef.current.classList.remove(
      "ring-2",
      "ring-yellow-400",
      "bg-yellow-50"
    );
  };

  const handleDrop = (e) => {
    e.preventDefault();
    dropRef.current.classList.remove(
      "ring-2",
      "ring-yellow-400",
      "bg-yellow-50"
    );
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // Handle background removal
  const handleGenerate = async (e) => {
    if (!file) return;
    e.preventDefault();

    try {
      setLoading(true);
      setResult(null);

      const toBase64 = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result);
          reader.onerror = (error) => reject(error);
        });

      const base64Image = await toBase64(file);
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first.");
        setLoading(false);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/aitools/background-remover",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ imageBase64: base64Image }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.message || "Something went wrong");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setResult(data.content);
    } catch (err) {
      console.error("Frontend Error:", err);
      alert("Failed to process image. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:py-16">
        {/* Hero */}
        <div className="text-center mb-10 mt-9">
          <div className="relative inline-block">
            <FaMagic className="text-6xl text-yellow-500 mx-auto mb-4 animate-pulse" />
            <div className="absolute -top-1 -right-1">
              <div className="relative">
                <div className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-yellow-400 opacity-75"></div>
                <div className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></div>
              </div>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 bg-clip-text  bg-gradient-to-r from-yellow-600 to-orange-600">
            Background Remover
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Upload an image and watch the background disappear like magic
          </p>
        </div>

        {/* Drag & Drop Card */}
        <div
          ref={dropRef}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.querySelector('input[type="file"]').click()}
          className="bg-white p-8 rounded-2xl shadow-lg mb-8 border-2 border-dashed border-gray-300 hover:border-yellow-400 transition-all duration-300 text-center cursor-pointer group"
        >
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <div className="p-4 bg-yellow-100 rounded-full group-hover:bg-yellow-200 transition-colors">
              <FaCloudUploadAlt className="text-4xl text-yellow-600" />
            </div>
            <div>
              <p className="text-gray-700 font-semibold text-lg mb-1">
                Drag & drop your image here
              </p>
              <p className="text-sm text-gray-500">or click to browse files</p>
              <p className="text-xs text-gray-400 mt-2">
                Supports JPG, PNG, WebP
              </p>
            </div>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="fileInput"
          />
        </div>

        {/* Preview */}
        {preview && (
          <div className="bg-white p-6 rounded-2xl shadow-lg mb-6 border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaImage className="text-yellow-500" />
              Image Preview
            </h3>
            <div className="flex justify-center">
              <img
                src={preview}
                alt="Preview"
                className="max-w-full max-h-80 rounded-xl shadow-md object-contain border border-gray-200"
              />
            </div>
            <p className="text-sm text-gray-500 text-center mt-3">
              Ready to remove the background? Click the button below.
            </p>
          </div>
        )}

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !file}
          className={`w-full py-4 text-white font-semibold rounded-2xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
            loading || !file
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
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
              Processing...
            </>
          ) : (
            <>
              <FaMagic className="text-sm" />
              Remove Background
            </>
          )}
        </button>

        {!file && (
          <p className="text-sm text-gray-500 text-center mt-3">
            Please upload an image first
          </p>
        )}

        {/* Result */}
        {result && (
          <div className="bg-white p-6 rounded-2xl shadow-xl mt-10 animate-fade-in border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center flex items-center justify-center gap-2">
              <FaMagic className="text-yellow-500" />
              Background Removed
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-700 mb-3">
                  Original
                </h3>
                <img
                  src={preview}
                  alt="Original"
                  className="rounded-xl shadow-md max-h-64 object-contain border border-gray-200 mx-auto"
                />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-700 mb-3">
                  Result
                </h3>
                <img
                  src={result}
                  alt="Background Removed"
                  className="rounded-xl shadow-md max-h-64 object-contain border border-gray-200 mx-auto"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={result}
                target="_blank"
                rel="noopener noreferrer"
                download="background-removed.png"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-xl hover:from-yellow-600 hover:to-orange-600 transition shadow-md"
              >
                <FaDownload /> Download Image
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(result);
                  alert("Copied image URL to clipboard!");
                }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-xl hover:bg-gray-200 transition shadow-md"
              >
                <FaImage /> Copy URL
              </button>
            </div>
          </div>
        )}

        {/* Tips Section */}
        {!result && !loading && (
          <div className="mt-12 bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3 flex items-center gap-2">
              <FaMagic className="text-yellow-600" />
              Pro Tips
            </h3>
            <ul className="text-gray-700 list-disc pl-5 space-y-2">
              <li>
                For best results, use images with clear subject-background
                contrast
              </li>
              <li>PNG format recommended for transparent backgrounds</li>
              <li>Higher resolution images may take longer to process</li>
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
