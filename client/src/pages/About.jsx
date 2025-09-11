import Navbar from "../components/Navbar";
import {
  FaMagic,
  FaImage,
  FaBrain,
  FaPalette,
  FaRocket,
  FaUsers,
} from "react-icons/fa";

export default function About() {
  const features = [
    {
      icon: (
        <FaMagic className="text-4xl text-purple-600 mb-3 animate-bounce" />
      ),
      title: "AI Automation",
      description:
        "Generate content, images, and ideas instantly using smart AI algorithms.",
    },
    {
      icon: (
        <FaImage className="text-4xl text-indigo-600 mb-3 animate-bounce" />
      ),
      title: "Image Tools",
      description:
        "Edit, enhance, and create images effortlessly with AI-powered tools.",
    },
    {
      icon: <FaBrain className="text-4xl text-green-600 mb-3 animate-bounce" />,
      title: "Content Creation",
      description: "Write articles, blogs, and titles faster than ever before.",
    },
    {
      icon: (
        <FaPalette className="text-4xl text-pink-600 mb-3 animate-bounce" />
      ),
      title: "Design Assistance",
      description: "AI-driven suggestions for design, layout, and creativity.",
    },
    {
      icon: (
        <FaRocket className="text-4xl text-yellow-600 mb-3 animate-bounce" />
      ),
      title: "Fast & Efficient",
      description:
        "Boost productivity and save time with instant AI solutions.",
    },
    {
      icon: <FaUsers className="text-4xl text-red-600 mb-3 animate-bounce" />,
      title: "Community Support",
      description:
        "Collaborate and share ideas with a growing AI creator community.",
    },
  ];

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-indigo-200 text-gray-800 px-6 py-20">
        {/* Intro Section */}
        <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl shadow-xl p-10 border border-white/30 mb-16 text-center mt-6">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
            About <span className="text-purple-600">CreatixAI</span>
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            CreatixAI is a suite of AI-powered tools designed to help creators,
            designers, and entrepreneurs bring their ideas to life faster and
            smarter.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Founded by passionate builders who believe in the magic of
            automation and design, CreatixAI blends cutting-edge technology with
            intuitive interfaces to empower your creativity.
          </p>
        </div>

        {/* Features Section */}
        <div className="max-w-5xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our <span className="text-indigo-600">Features</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-md rounded-3xl shadow-lg p-6 text-center border border-white/20 hover:shadow-2xl transition duration-500 transform hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {feature.icon}
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-700 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose CreatixAI Section */}
        <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl shadow-xl p-10 border border-white/30">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Why Choose <span className="text-purple-600">CreatixAI</span>
          </h2>
          <ul className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <li>
              ✅ Boost productivity with instant AI-generated content and
              images.
            </li>
            <li>✅ User-friendly interface that anyone can navigate.</li>
            <li>✅ Save time and resources while enhancing creativity.</li>
            <li>
              ✅ A growing community to share ideas, feedback, and inspiration.
            </li>
            <li>✅ Always updated with the latest AI technologies.</li>
          </ul>
        </div>
      </div>

      <style>{`
        .animate-fade-in {
          opacity: 0;
          animation: fadeIn 0.6s forwards ease-in-out;
        }
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
