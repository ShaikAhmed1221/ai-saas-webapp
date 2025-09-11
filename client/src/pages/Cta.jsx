import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Cta() {
  return (
    <div className="relative mt-24 px-6">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <div className="w-[80%] h-40 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 blur-3xl rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-purple-300 rounded-full opacity-40 blur-2xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-16 h-16 bg-indigo-300 rounded-full opacity-40 blur-2xl animate-float-reverse"></div>
      </div>

      {/* CTA Container */}
      <div className="relative text-center bg-white/80 backdrop-blur-xl p-12 rounded-3xl shadow-[0_20px_60px_rgba(67,56,202,0.15)] border border-white/20 max-w-4xl mx-auto transform transition-all duration-700 hover:shadow-[0_25px_80px_rgba(67,56,202,0.25)] hover:-translate-y-1">
        {/* Decorative Corner Elements */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-purple-400 rounded-tl-3xl"></div>
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-indigo-400 rounded-tr-3xl"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-pink-400 rounded-bl-3xl"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-blue-400 rounded-br-3xl"></div>

        {/* Floating Sparkles */}
        <div className="absolute -top-3 -right-3 text-yellow-400 animate-bounce-slow">
          <Sparkles size={24} fill="currentColor" />
        </div>
        <div className="absolute -bottom-3 -left-3 text-purple-400 animate-bounce-slow delay-700">
          <Sparkles size={24} fill="currentColor" />
        </div>

        <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
          Unleash Your{" "}
          <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
            Creative Superpowers
          </span>
        </h3>
        <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
          Whether you're a designer, writer, marketer, or dreamer — our AI tools
          are built to amplify your ideas and accelerate your workflow. Say
          goodbye to creative blocks and hello to effortless innovation.
        </p>
        <Link to="/features">
          <button className="group relative px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 hover:from-purple-600 hover:via-pink-600 hover:to-indigo-600 transition-all duration-500 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 overflow-hidden">
            {/* Button shine effect on hover */}
            <span className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 group-hover:animate-shine"></span>

            <span className="flex items-center justify-center gap-2 cursor-pointer">
              Explore All Tools
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </span>
          </button>
        </Link>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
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
            transform: translateY(10px) rotate(-5deg);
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

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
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

        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
