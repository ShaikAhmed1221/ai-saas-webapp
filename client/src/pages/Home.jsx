import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Features from "../components/Features";
import HowItWorks from "./HowItWorks";
import { FaRocket, FaPlayCircle, FaStar, FaQuoteLeft } from "react-icons/fa";

export default function Home() {
  return (
    <div className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-green-50 min-h-screen overflow-hidden text-gray-800">
      {/* Animated Background Elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-300 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-300 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-pink-300 rounded-full opacity-15 blur-3xl"></div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 pt-20 animate-fadeIn z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900 mb-6 mt-10">
            Unleash Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
              Creativity
            </span>{" "}
            with AI
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Generate articles, blog titles, images, resumes, and more – all
            powered by advanced AI algorithms.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/features">
              <button className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:from-purple-700 hover:to-indigo-700 hover:scale-105">
                <FaRocket className="transition-transform duration-300 group-hover:rotate-45" />
                Get started – it's free
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Features />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Shaik's AI Studio
              </h3>
              <p className="text-gray-400 mt-2">
                AI-powered tools for modern creators
              </p>
            </div>

            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="text-sm hover:text-purple-300 transition-colors"
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                className="text-sm hover:text-purple-300 transition-colors"
              >
                Terms
              </Link>
              <Link
                to="/contact"
                className="text-sm hover:text-purple-300 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>
              &copy; {new Date().getFullYear()} Shaik's AI Studio. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-in-out;
        }

        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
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
