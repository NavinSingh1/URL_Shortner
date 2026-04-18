import { FaLink, FaQrcode, FaArrowRight, FaGlobe, FaHeart, FaBullseye, FaChartLine, FaShieldAlt, FaBolt } from "react-icons/fa";
import { useAuth0 } from "@auth0/auth0-react";
import * as React from "react";

const Home = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0();
  const [inputUrl, setInputUrl] = React.useState("");

  const handleGetLinkClick = () => {
    if (!isAuthenticated) {
      loginWithRedirect();
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#0f172a] text-white overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          {/* Badge */}
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm">
              <FaBolt className="text-xs" />
              <span>Trusted by 500K+ users worldwide</span>
            </div>
          </div>

          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight animate-fade-in-up">
              Shorten Links,{" "}
              <span className="gradient-text">Amplify Reach</span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Transform long, messy URLs into clean, trackable short links. Get powerful analytics, QR codes, and custom branding — all in one platform.
            </p>
          </div>

          {/* Action Tabs */}
          <div className="mt-8 flex justify-center gap-3 animate-fade-in-up animation-delay-200">
            <button className="flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-500/30 transition-colors duration-200">
              <FaLink className="text-xs" /> Short Link
            </button>
            <button className="flex items-center gap-2 bg-white/5 border border-white/10 text-gray-400 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200">
              <FaQrcode className="text-xs" /> QR Code
            </button>
          </div>

          {/* URL Input Card */}
          <div className="mt-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            <div className="glass rounded-2xl p-6 sm:p-8 animate-pulse-glow">
              <h3 className="text-xl font-semibold text-white mb-1">Shorten a long link</h3>
              <p className="text-sm text-gray-400 mb-5">No credit card required. Start for free.</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                    Paste your long URL
                  </label>
                  <input
                    type="url"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                    placeholder="https://example.com/my-very-long-url-that-needs-shortening"
                  />
                </div>

                <button
                  onClick={handleGetLinkClick}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 cursor-pointer group"
                >
                  Get your free link
                  <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>

          {/* Free Plan Info */}
          <div className="mt-8 text-center animate-fade-in-up animation-delay-400">
            <p className="text-sm text-gray-500 mb-3">Your free plan includes:</p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                5 short links/month
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                3 custom back-halves
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                Unlimited clicks
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#f8fafc] py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Trusted by millions,{" "}
              <span className="gradient-text">loved globally</span>
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Join hundreds of thousands of brands, creators, and businesses who rely on our platform every day.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: FaGlobe, value: "500K+", label: "Global paying customers", color: "text-indigo-500", bg: "bg-indigo-50" },
              { icon: FaLink, value: "256M", label: "Links & QR Codes created monthly", color: "text-purple-500", bg: "bg-purple-50" },
              { icon: FaHeart, value: "800+", label: "App integrations", color: "text-pink-500", bg: "bg-pink-50" },
              { icon: FaBullseye, value: "10B", label: "Clicks & scans monthly", color: "text-amber-500", bg: "bg-amber-50" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`text-xl ${stat.color}`} />
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">{stat.value}</h3>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Everything you need to{" "}
              <span className="gradient-text">manage links</span>
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Powerful features to help you create, manage, and track your shortened URLs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: FaBolt,
                title: "Lightning Fast",
                desc: "Create short links in seconds. Our platform is optimized for speed and reliability.",
                color: "from-indigo-500 to-blue-500",
              },
              {
                icon: FaChartLine,
                title: "Detailed Analytics",
                desc: "Track clicks, geographic data, and referral sources with our powerful analytics dashboard.",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: FaShieldAlt,
                title: "Secure & Reliable",
                desc: "Enterprise-grade security with 99.9% uptime. Your links are always available.",
                color: "from-amber-500 to-orange-500",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group relative bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
