import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-indigo-200 text-gray-800 px-4 sm:px-6 lg:px-20 py-20">
        <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl shadow-xl p-8 sm:p-10 border border-white/30 mt-5">
          {/* Header */}
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 text-center">
            Get in <span className="text-purple-600">Touch</span>
          </h1>
          <p className="text-md sm:text-lg text-gray-700 mb-8 text-center">
            Have a question, suggestion, or just want to say hello? We'd love to
            hear from you.
          </p>

          {/* Form */}
          <form className="space-y-4 sm:space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm transition"
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none shadow-sm transition"
            ></textarea>
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 transition-all shadow-lg"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Optional Contact Info */}
        <div className="max-w-3xl mx-auto mt-10 text-center text-gray-700 space-y-2 text-sm sm:text-base">
          <p>
            Email: <span className="font-medium">support@creatixai.com</span>
          </p>
          <p>
            Phone: <span className="font-medium">+91 98765 43210</span>
          </p>
          <p>Follow us on social media for updates and news!</p>
        </div>
      </div>
    </div>
  );
}
