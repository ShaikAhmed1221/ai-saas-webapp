import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import {
  FaMagic,
  FaImage,
  FaDownload,
  FaCloudUploadAlt,
  FaSync,
} from "react-icons/fa";

export default function FaceEnhancer() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const dropRef = useRef(null);

  const handleFile = (selectedFile) => {
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setEnhancedImage(null);
    }
  };

  const handleFileChange = (e) => handleFile(e.target.files[0]);

  const handleDragOver = (e) => {
    e.preventDefault();
    dropRef.current.classList.add(
      "ring-4",
      "ring-yellow-400",
      "bg-yellow-50",
      "scale-105"
    );
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    dropRef.current.classList.remove(
      "ring-4",
      "ring-yellow-400",
      "bg-yellow-50",
      "scale-105"
    );
  };

  const handleDrop = (e) => {
    e.preventDefault();
    dropRef.current.classList.remove(
      "ring-4",
      "ring-yellow-400",
      "bg-yellow-50",
      "scale-105"
    );
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleEnhance = async () => {
    if (!file) return alert("Please select an image first");

    try {
      setLoading(true);
      setEnhancedImage(null);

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
        "http://localhost:5000/api/aitools/face-enhancer",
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
      setEnhancedImage(data.enhancedImageUrl);
    } catch (err) {
      console.error("Frontend Error:", err);
      alert("Failed to process image. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-200 rounded-full opacity-20 blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-orange-200 rounded-full opacity-20 blur-3xl animate-float-reverse"></div>
      </div>

      <Navbar />

      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:py-16">
        {/* Header */}
        <div className="text-center mb-10 mt-9">
          <div className="relative inline-block mb-4">
            <div className="absolute inset-0 bg-yellow-400 rounded-full opacity-20 blur-xl animate-ping-slow"></div>
            <FaMagic className="text-6xl text-yellow-500 relative z-10 animate-pulse" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 bg-clip-text bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600">
            AI Face Enhancer
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Transform your portraits with AI-powered enhancement technology
          </p>
        </div>

        {/* Upload / Drag & Drop */}
        <div
          ref={dropRef}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.querySelector('input[type="file"]').click()}
          className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg mb-8 border-2 border-dashed border-gray-300 hover:border-yellow-400 transition-all duration-300 text-center cursor-pointer group hover:shadow-xl"
        >
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-yellow-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md"></div>
              <div className="p-4 bg-yellow-100 rounded-full group-hover:bg-yellow-200 group-hover:scale-110 transition-all duration-300 relative z-10">
                <FaCloudUploadAlt className="text-4xl text-yellow-600" />
              </div>
            </div>
            <p className="text-gray-700 font-semibold text-lg mb-1 group-hover:text-gray-900 transition-colors">
              Drag & drop your image here
            </p>
            <p className="text-sm text-gray-500 group-hover:text-gray-600 transition-colors">
              or click to browse files (JPG, PNG, WEBP)
            </p>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Preview */}
        {preview && (
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg mb-6 border border-gray-100 transition-all duration-500 animate-fade-in">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaImage className="text-yellow-500" /> Image Preview
            </h3>
            <div className="relative overflow-hidden rounded-xl shadow-md border border-gray-200 group">
              <img
                src={preview}
                alt="Preview"
                className="w-full max-h-80 object-contain transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <p className="text-sm text-gray-500 text-center mt-3">
              Ready to enhance your image? Click the button below.
            </p>
          </div>
        )}

        {/* Enhance Button */}
        <button
          onClick={handleEnhance}
          disabled={loading || !file}
          className={`w-full py-4 text-white font-semibold rounded-2xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group ${
            loading || !file
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 hover:shadow-xl"
          }`}
        >
          {/* Shine effect */}
          <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 group-hover:animate-shine"></span>

          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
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
              <FaMagic className="text-sm" /> Enhance Image
            </>
          )}
        </button>

        {/* Enhanced Image Result */}
        {enhancedImage && (
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl mt-10 animate-fade-in border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center flex items-center justify-center gap-2">
              <div className="p-2 bg-yellow-100 rounded-full">
                <FaMagic className="text-yellow-500" />
              </div>
              Enhanced Result
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-700 mb-3 bg-gray-100 py-2 rounded-lg">
                  Original
                </h3>
                <div className="relative overflow-hidden rounded-xl shadow-md border border-gray-200 group">
                  <img
                    src={preview}
                    alt="Original"
                    className="w-full h-64 object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-700 mb-3 bg-yellow-100 py-2 rounded-lg">
                  Enhanced
                </h3>
                <div className="relative overflow-hidden rounded-xl shadow-md border-2 border-yellow-200 group">
                  <img
                    src={enhancedImage}
                    alt="Enhanced Face"
                    className="w-full h-64 object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    AI
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={enhancedImage}
                target="_blank"
                rel="noopener noreferrer"
                download="enhanced-face.png"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-300 shadow-md hover:shadow-lg group"
              >
                <FaDownload className="group-hover:animate-bounce" /> Download
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(enhancedImage);
                  alert("Copied image URL to clipboard!");
                }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-xl hover:bg-gray-200 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <FaImage /> Copy URL
              </button>
              <button
                onClick={() => {
                  setFile(null);
                  setPreview(null);
                  setEnhancedImage(null);
                }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-100 text-indigo-800 font-semibold rounded-xl hover:bg-indigo-200 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <FaSync /> Start Over
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(3deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }
        @keyframes floatReverse {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(10px) rotate(-3deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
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
        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 0.2;
          }
          75%,
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.7s ease-in-out;
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-reverse {
          animation: floatReverse 10s ease-in-out infinite;
        }
        .animate-shine {
          animation: shine 1.5s ease-in-out;
        }
        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
}
