

import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className='bg-gray-100 py-4 relative'>
      {/* Contact Section */}
      {/* <div className="bg-grey-800 py-8">
        <div className="container mx-auto flex justify-center">
          <div className="bg-white text-center p-8 rounded-lg shadow-md max-w-4xl w-full flex flex-col md:flex-row justify-between items-center">
            <h3 className="text-lg font-medium text-gray-700 mb-4 md:mb-0">
              Ready to get started? <br /> Talk to us today
            </h3>
            <button className="bg-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-600">
              Get Started
            </button>
          </div>
        </div>
      </div> */}

      {/* Footer Main Section */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 py-12 px-4">
        {/* About Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Navin Kumar Singh</h3>
          <p>Welcome to my Website! I hope you have liked it and love the work I am doing.</p>
        </div>

        {/* Subscribe Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Subscribe to get important updates</h3>
          <form action="#" className="flex flex-col">
            <input
              type="email"
              required
              autoComplete="off"
              placeholder="Email"
              className="rounded-full px-4 py-2 mb-4 text-gray-700"
            />
            <button className="bg-purple-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-purple-600">
              Subscribe
            </button>
          </form>
        </div>

        {/* Social Links Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/leonavin.singh/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full hover:bg-gray-200"
            >
              <FaFacebook className="text-blue-900 text-2xl" />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full hover:bg-gray-200"
            >
              <FaInstagram className="text-pink-600 text-2xl" />
            </a>
            <a
              href="https://www.linkedin.com/in/navinkumarsingh123/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-full hover:bg-gray-200"
            >
              <FaLinkedin className="text-blue-700 text-2xl" />
            </a>
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p>Call Us: +91 8443050956</p>
          <p>Email: navinsingh9701431@gmail.com</p>
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="relative">
        <div className="h-0.5 bg-gray-300 shadow-md"></div>
      </div>

      <div className="bg-grey-800 py-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} NavinKrSingh. All Rights Reserved</p>
          <div className="flex space-x-4">
            <p className="cursor-pointer">Privacy Policy</p>
            <p className="cursor-pointer">Terms & Conditions</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

