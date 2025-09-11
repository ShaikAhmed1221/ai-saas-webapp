import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FeaturesPage from "./pages/FeaturesPage";
import Community from "./pages/Community";
import HowItWorks from "./pages/HowItWorks";
// AI Tools Pages
import ArticleGenerator from "./pages/ArticleGenerator";
import BlogTitleGenerator from "./pages/BlogTitleGenerator";
import ImageGenerator from "./pages/ImageGenerator";
import BackgroundRemover from "./pages/BackgroundRemover";
import ProfilePage from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Contact from "./pages/Contact";
import About from "./pages/About";
import FaceSwap from "./pages/FaceSwap";
import FaceEnhancer from "./pages/FaceEnhancer";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
      <Route
        path="/features/article-generator"
        element={<ArticleGenerator />}
      />
      <Route path="/features/face-Swap" element={<FaceSwap />} />
      <Route
        path="/features/blog-title-generator"
        element={<BlogTitleGenerator />}
      />
      <Route path="/community" element={<Community />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/features/image-generator" element={<ImageGenerator />} />
      <Route path="/features/face-enhancer" element={<FaceEnhancer />} />
      <Route
        path="/features/background-remover"
        element={<BackgroundRemover />}
      />
    </Routes>
  );
}

export default App;
