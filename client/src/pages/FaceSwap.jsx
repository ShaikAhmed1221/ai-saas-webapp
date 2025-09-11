import { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import {
  FaDownload,
  FaUpload,
  FaSyncAlt,
  FaUser,
  FaImage,
} from "react-icons/fa";

export default function FaceSwap() {
  const [sourceFile, setSourceFile] = useState(null);
  const [targetFile, setTargetFile] = useState(null);
  const [sourcePreview, setSourcePreview] = useState(null);
  const [targetPreview, setTargetPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const sourceInputRef = useRef(null);
  const targetInputRef = useRef(null);

  const handleFileChange = (file, type) => {
    const previewURL = URL.createObjectURL(file);
    if (type === "source") {
      setSourceFile(file);
      setSourcePreview(previewURL);
    } else {
      setTargetFile(file);
      setTargetPreview(previewURL);
    }
  };

  const handleDrop = (e, type) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      handleFileChange(file, type);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("ring-2", "ring-indigo-400", "bg-indigo-50");
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove(
      "ring-2",
      "ring-indigo-400",
      "bg-indigo-50"
    );
  };

  const handleGenerate = async () => {
    if (!sourceFile || !targetFile) {
      alert("Please upload both images.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("source_image", sourceFile);
      formData.append("target_image", targetFile);

      const response = await fetch(
        "http://localhost:5000/api/aitools/face-swap",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success || !data.data?.output_image_url) {
        alert(data.message || "Face swap failed.");
        setLoading(false);
        return;
      }

      setResult(data.data.output_image_url);
    } catch (err) {
      console.error("Frontend Error:", err);
      alert("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  const DragDropArea = ({ label, preview, type, inputRef }) => (
    <div
      onDrop={(e) => handleDrop(e, type)}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current.click()}
      className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 hover:border-indigo-400 group h-full"
    >
      <div className="p-3 bg-indigo-100 rounded-full group-hover:bg-indigo-200 transition-colors mb-4">
        {type === "source" ? (
          <FaUser className="text-2xl text-indigo-600" />
        ) : (
          <FaImage className="text-2xl text-indigo-600" />
        )}
      </div>
      <p className="text-gray-700 font-medium mb-3">{label}</p>
      <p className="text-sm text-gray-500 mb-4">Supports JPG, PNG, WebP</p>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={(e) =>
          e.target.files[0] && handleFileChange(e.target.files[0], type)
        }
        className="hidden"
      />
      {preview ? (
        <img
          src={preview}
          alt={`${type} preview`}
          className="mt-4 w-full max-h-60 rounded-xl shadow-md object-cover border border-gray-200"
        />
      ) : (
        <div className="p-4 bg-gray-100 rounded-xl w-full flex items-center justify-center mt-4">
          <FaUpload className="text-xl text-gray-400" />
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />
      <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:py-16">
        {/* Hero */}
        <div className="text-center mb-12 mt-10">
          <div className="relative inline-block mb-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto">
              <FaSyncAlt
                className="text-3xl text-indigo-600 animate-spin"
                style={{ animationDuration: "3s" }}
              />
            </div>
            <div className="absolute -top-1 -right-1">
              <div className="relative">
                <div className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-indigo-400 opacity-75"></div>
                <div className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></div>
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            AI Face Swap Tool
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            Swap faces between images with AI magic
          </p>
        </div>

        {/* Drag & Drop Uploads */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FaUser className="text-indigo-500" />
              Source Face
            </h3>
            <DragDropArea
              label="Drag & drop or click to upload"
              preview={sourcePreview}
              type="source"
              inputRef={sourceInputRef}
            />
          </div>

          <div className="flex flex-col">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FaImage className="text-indigo-500" />
              Target Image
            </h3>
            <DragDropArea
              label="Drag & drop or click to upload"
              preview={targetPreview}
              type="target"
              inputRef={targetInputRef}
            />
          </div>
        </div>

        {/* Status Indicator */}
        {!sourceFile || !targetFile ? (
          <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 mb-6">
            <p className="text-yellow-800 text-center">
              {!sourceFile && !targetFile
                ? "Upload both images to continue"
                : !sourceFile
                ? "Upload a source face image"
                : "Upload a target image"}
            </p>
          </div>
        ) : null}

        {/* Swap Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !sourceFile || !targetFile}
          className={`w-full py-4 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
            loading || !sourceFile || !targetFile
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-lg hover:shadow-xl"
          }`}
        >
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
              <FaSyncAlt />
              Swap Faces
            </>
          )}
        </button>

        {/* Result */}
        {result && (
          <div className="bg-white p-6 rounded-2xl shadow-xl mt-10 animate-fade-in border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center flex items-center justify-center gap-2">
              <FaSyncAlt className="text-indigo-500" />
              Face Swap Result
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="text-center">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Source Face
                </h3>
                <img
                  src={sourcePreview}
                  alt="Source face"
                  className="rounded-xl shadow-md h-40 object-cover w-full border border-gray-200"
                />
              </div>
              <div className="text-center">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Target Image
                </h3>
                <img
                  src={targetPreview}
                  alt="Target image"
                  className="rounded-xl shadow-md h-40 object-cover w-full border border-gray-200"
                />
              </div>
              <div className="text-center">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Result
                </h3>
                <img
                  src={result}
                  alt="Face Swapped Output"
                  className="rounded-xl shadow-md h-40 object-cover w-full border border-gray-200"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <a
                href={result}
                target="_blank"
                rel="noopener noreferrer"
                download="face-swap-result.png"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-md hover:shadow-lg"
              >
                <FaDownload /> Download Result
              </a>
            </div>
          </div>
        )}

        {/* Tips Section */}
        {!result && !loading && (
          <div className="mt-10 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
            <h3 className="text-lg font-semibold text-indigo-800 mb-3 flex items-center gap-2">
              <FaSyncAlt className="text-indigo-600" />
              Tips for Best Results
            </h3>
            <ul className="text-gray-700 list-disc pl-5 space-y-2">
              <li>Use clear, front-facing photos for best face detection</li>
              <li>Ensure good lighting on both faces</li>
              <li>Images with similar angles work better</li>
              <li>Higher resolution images produce better results</li>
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
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
