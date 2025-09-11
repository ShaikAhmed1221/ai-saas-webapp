import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  FaMagic,
  FaPaintBrush,
  FaImage,
  FaObjectGroup,
  FaUserCircle,
  FaChevronRight,
} from "react-icons/fa";

const features = [
  {
    title: "Article Generator",
    description:
      "Craft compelling, SEO-optimized articles in seconds. Perfect for bloggers, marketers, and creators who want quality content without the grind.",
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-100",
    icon: <FaMagic className="text-indigo-500" />,
    image: "/Article_Generator.png",
    button: "Try Now",
    buttonColor:
      "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700",
    route: "/features/article-generator", // Fixed: added leading slash
  },
  {
    title: "Blog Title Generator",
    description:
      "Generate irresistible blog titles that boost clicks and engagement. Ideal for content strategists and SEO pros.",
    color: "text-green-500",
    bgColor: "bg-green-50",
    borderColor: "border-green-100",
    icon: <FaPaintBrush className="text-green-500" />,
    image: "/blog-title-generator.jpg",
    button: "Generate Title",
    buttonColor:
      "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
    route: "/features/blog-title-generator", // Fixed: added leading slash
  },
  {
    title: "Image Generator",
    description:
      "Turn your imagination into visuals with AI-powered image creation. Great for designers, storytellers, and social media creatives.",
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-100",
    icon: <FaImage className="text-pink-500" />,
    image: "/image_generator.jpg",
    button: "Create Image",
    buttonColor:
      "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700",
    route: "/features/image-generator", // Fixed: added leading slash
  },
  {
    title: "Background Remover",
    description:
      "Clean up your visuals by removing backgrounds instantly. Ideal for product shots, profile pics, and design workflows.",
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-100",
    icon: <FaObjectGroup className="text-yellow-500" />,
    image: "/AI-Background-Remover.webp",
    button: "Remove Background",
    buttonColor:
      "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700",
    route: "/features/background-remover", // Fixed: added leading slash
  },
  {
    title: "Face Enhancer",
    description:
      "Enhance face images to super resolution using advanced AI algorithms. Perfect for improving clarity and sharpness of portraits.",
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-100",
    icon: <FaMagic className="text-red-500" />,
    image: "/face-enhancer.webp",
    button: "Enhance Face",
    buttonColor:
      "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
    route: "/features/face-enhancer",
  },

  {
    title: "AI Face Swap",
    description:
      "Swap faces between two images seamlessly using AI technology. Perfect for fun edits and creative projects.",
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-100",
    icon: <FaUserCircle className="text-purple-500" />,
    image: "/face-swap.png",
    button: "Swap Faces",
    buttonColor:
      "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
    route: "/features/face-swap", // Fixed: added leading slash
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 mt-7">
            Unleash Your{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Creativity
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our suite of AI-powered tools designed to inspire,
            simplify, and elevate your content creation journey.
          </p>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Icon Badge */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md z-20 group-hover:scale-110 transition-transform">
                    <div className="text-xl">{feature.icon}</div>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6">
                  <h3
                    className={`text-xl font-bold mb-3 text-gray-800 group-hover:${feature.color} transition-colors`}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  <Link
                    to={feature.route}
                    className={`inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl font-semibold text-white transition-all duration-300 shadow-md hover:shadow-lg hover:gap-3 ${feature.buttonColor}`}
                  >
                    <span>{feature.button}</span>
                    <FaChevronRight className="text-sm group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Hover Effect */}
                <div
                  className={`absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${feature.borderColor}`}
                  style={{ pointerEvents: "none" }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-0 right-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-200 rounded-full opacity-30 blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-0 -right-40 w-80 h-80 bg-indigo-200 rounded-full opacity-30 blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-pink-200 rounded-full opacity-30 blur-3xl animate-pulse-slow delay-2000"></div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.4;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
