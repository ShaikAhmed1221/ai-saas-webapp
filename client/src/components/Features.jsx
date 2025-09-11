import {
  PenTool,
  Edit3,
  ImageIcon,
  Crop,
  Trash2,
  FileSearch,
} from "lucide-react";

const features = [
  {
    title: "Article Generator",
    description:
      "Craft compelling, SEO-optimized articles in seconds. Perfect for bloggers, marketers, and creators who want quality content without the grind.",
    color: "black",
    image: "/Article_Generator.png",
    route: "features/article-generator",
  },
  {
    title: "Blog Title Generator",
    description:
      "Generate irresistible blog titles that boost clicks and engagement. Ideal for content strategists and SEO pros.",
    color: "black",
    image: "/blog-title-generator.jpg",
    route: "features/blog-title-generator",
  },
  {
    title: "Image Generator",
    description:
      "Turn your imagination into visuals with AI-powered image creation. Great for designers, storytellers, and social media creatives.",
    color: "black",
    image: "/image_generator.jpg",
    route: "features/image-generator",
  },
  {
    title: "Background Remover",
    description:
      "Clean up your visuals by removing backgrounds instantly. Ideal for product shots, profile pics, and design workflows.",
    color: "black",
    image: "/AI-Background-Remover.webp",
    route: "features/background-remover",
  },
  {
    title: "Face Enhancer",
    description:
      "Enhance face images to super resolution using advanced AI algorithms. Perfect for improving clarity and sharpness of portraits.",
    color: "black",
    image: "/face-enhancer.webp",
    route: "/features/face-enhancer",
  },
  {
    title: "AI Face Swap",
    description:
      "Swap faces between two images seamlessly using AI technology. Perfect for fun edits and creative projects.",
    color: "black",
    image: "/face-swap.png",
    route: "features/face-swap",
  },
];

export default function Features() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold mb-4 text-gray-800">
            Mesmerising <span className="text-purple-600">Features</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the powerful features designed to bring your creative
            visions to life effortlessly.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col border border-white/30"
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden group">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Text Section */}
              <div className="p-6 flex-1 flex flex-col space-y-4">
                <div className={`text-xl font-bold ${feature.color}`}>
                  {feature.title}
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
