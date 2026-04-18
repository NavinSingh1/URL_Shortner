import { FaFacebook, FaInstagram, FaLinkedin, FaLink, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const Footer = () => {
  const { loginWithRedirect } = useAuth0();
  return (
    <footer className="bg-[#0f172a] text-gray-300">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-8 sm:p-12">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Ready to get started?</h3>
                <p className="text-white/80 mt-1">Create your free account and start shortening URLs today.</p>
              </div>
              <button
                onClick={() => loginWithRedirect()}
                className="whitespace-nowrap bg-white text-indigo-600 font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 shadow-lg cursor-pointer"
              >
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <FaLink className="text-white text-sm" />
              </div>
              <span className="text-lg font-bold text-white">
                Snip<span className="text-indigo-400">URL</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Built by Navin Kumar Singh. A powerful URL shortener to help you manage and track your links effectively.
            </p>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Stay Updated</h4>
            <p className="text-sm text-gray-400 mb-3">Get notified about new features and updates.</p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-200"
              />
              <button className="w-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-indigo-500/30 transition-colors duration-200 cursor-pointer">
                Subscribe
              </button>
            </form>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Follow Us</h4>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/leonavin.singh/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all duration-200"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 transition-all duration-200"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/in/navinkumarsingh123/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-300 hover:bg-blue-500/10 hover:border-blue-500/30 transition-all duration-200"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📞 +91 8443050956</p>
              <p>✉️ navinsingh9701431@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <p className="flex items-center gap-1">
              © {new Date().getFullYear()} Made with <FaHeart className="text-red-500 text-[10px]" /> by Navin Kr Singh
            </p>
            <div className="flex items-center gap-6">
              <Link to="/about" className="hover:text-gray-300 transition-colors duration-200">About</Link>
              <Link to="/contact" className="hover:text-gray-300 transition-colors duration-200">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
