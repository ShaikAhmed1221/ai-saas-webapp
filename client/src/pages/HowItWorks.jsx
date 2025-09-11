import { Brain, Sparkles, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Cta from "./Cta";

const steps = [
  {
    title: "1. Provide Input",
    description:
      "Start by entering your prompt, uploading an image, or selecting the tool you want to use.",
    icon: Brain,
    color: "bg-gradient-to-br from-blue-400 to-blue-600 text-white",
  },
  {
    title: "2. AI Does the Magic",
    description:
      "Our advanced AI models process your input instantly to generate accurate and creative results.",
    icon: Sparkles,
    color: "bg-gradient-to-br from-purple-400 to-purple-600 text-white",
  },
  {
    title: "3. Get Your Output",
    description:
      "Download, copy, or edit your results seamlessly. Boost productivity in just a few clicks.",
    icon: CheckCircle,
    color: "bg-gradient-to-br from-green-400 to-green-600 text-white",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-24 min-h-screen overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-300 rounded-full opacity-20 blur-3xl animate-float"></div>
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-purple-300 rounded-full opacity-20 blur-3xl animate-float-reverse"></div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <Navbar />

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          How It{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Works
          </span>
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-16 max-w-2xl mx-auto leading-relaxed">
          Get started in three simple steps. No complex setup required — just
          input, process, and get your results instantly.
        </p>

        {/* Steps */}
        <div className="grid gap-10 grid-cols-1 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden animate-fadeIn"
            >
              {/* Hover effect background */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Connecting line between steps (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-5 w-10 h-1 bg-gradient-to-r from-blue-300 to-purple-300 group-hover:from-blue-400 group-hover:to-purple-400 transition-colors duration-300 z-20"></div>
              )}

              <div className="relative z-10">
                <div
                  className={`flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full ${step.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <step.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base group-hover:text-gray-700 transition-colors">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Cta />

      {/* Animation styles */}
      <style jsx>{`
        .bg-grid-pattern {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(148 163 184 / 0.05)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e");
        }

        .animate-fadeIn {
          animation: fadeIn 0.7s ease-in-out;
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-float-reverse {
          animation: floatReverse 10s ease-in-out infinite;
        }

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
            transform: translateY(-20px) rotate(5deg);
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
            transform: translateY(25px) rotate(-5deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }
      `}</style>
    </section>
  );
}
