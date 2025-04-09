import { FaLink, FaQrcode, FaArrowRight, FaGlobe, FaHeart, FaBullseye } from "react-icons/fa";
import { useAuth0 } from "@auth0/auth0-react";

const Home = () => {
  const { loginWithRedirect, isAuthenticated } = useAuth0();

  const handleGetLinkClick = () => {
    if (!isAuthenticated) {
      loginWithRedirect(); // Redirect to Auth0 login
    } else {
      console.log("User is authenticated! Proceed with URL shortening...");
      // Add further logic here to process the URL shortening
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#0D1B2A] text-white py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold">Build stronger digital connections</h2>
          <p className="text-gray-300 mt-3">
            Use our URL shortener, QR Codes, and landing pages to engage your audience and connect them to the right
            information. Build, edit, and track everything inside the Bitly Connections Platform.
          </p>

          {/* Buttons for Short Link & QR Code */}
          <div className="mt-5 flex justify-center gap-4">
            <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg shadow-md font-semibold">
              <FaLink className="text-orange-600" /> Short link
            </button>
            <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg shadow-md font-semibold">
              <FaQrcode className="text-blue-600" /> QR Code
            </button>
          </div>
        </div>

        {/* Shorten Link Form */}
        <div className="bg-white text-black p-6 rounded-lg shadow-lg max-w-2xl mx-auto mt-10">
          <h3 className="text-xl font-bold">Shorten a long link</h3>
          <p className="text-gray-500 text-sm mt-1">No credit card required.</p>

          <div className="mt-4">
            <label className="font-semibold text-sm block mb-2">Paste your long link here</label>
            <input
              type="text"
              className="w-full px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com/my-long-url"
            />
          </div>

          <button
            className="mt-4 flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition hover:bg-blue-700 cursor-pointer"
            onClick={handleGetLinkClick}
          >
            Get your link for free <FaArrowRight />
          </button>
        </div>

        {/* Free Plan Section */}
        <div className="text-center mt-6">
          <p className="font-semibold">Sign up for free. Your free plan includes:</p>
          <div className="flex justify-center gap-6 text-sm mt-2 text-gray-300">
            <span>⭐ 5 short links/month</span>
            <span>🔄 3 custom back-halves/month</span>
            <span>📊 Unlimited link clicks</span>
          </div>
        </div>

        {/* Logos Section */}
        <div className="flex justify-center gap-8 mt-6 text-gray-400 text-sm">
          <span>🔵 Curology</span>
          <span>⚡ NOVASOL</span>
          <span>🔋 Red Power Bikes</span>
          <span>🏨 Marriott Bonvoy</span>
          <span>📰 The New York Times</span>
          <span>📦 SMALLS</span>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#F9F9F9] text-center py-16 px-6">
        <h2 className="text-3xl font-bold text-[#0D1B2A]">
          Adopted and loved by millions of users for over a decade
        </h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaGlobe className="text-3xl text-blue-600 mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-[#0D1B2A]">500K+</h3>
            <p className="text-gray-600 text-sm">Global paying customers</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaLink className="text-3xl text-orange-600 mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-[#0D1B2A]">256M</h3>
            <p className="text-gray-600 text-sm">Links & QR Codes created monthly</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaHeart className="text-3xl text-red-600 mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-[#0D1B2A]">800+</h3>
            <p className="text-gray-600 text-sm">App integrations</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <FaBullseye className="text-3xl text-yellow-600 mx-auto mb-2" />
            <h3 className="text-3xl font-bold text-[#0D1B2A]">10B</h3>
            <p className="text-gray-600 text-sm">Connections (clicks & scans monthly)</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
