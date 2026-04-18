import * as React from "react";
import facebook from '../../assets/facebook.png'
import instagram from '../../assets/instagram.png'
import linkedin from '../../assets/linkedin.png'
import Lottie from 'lottie-react'
import contact from '../../assets/Contact.json'
import { FaPaperPlane } from 'react-icons/fa';

const Contact: React.FunctionComponent = () => {
    return (
        <section className="bg-[#0f172a] min-h-screen relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Header */}
                <div className="text-center mb-14">
                    <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Contact</p>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                        Get in <span className="gradient-text">Touch</span>
                    </h1>
                    <p className="mt-4 text-gray-400 max-w-md mx-auto">
                        I'm always open to new opportunities and collaboration. Feel free to reach out!
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Left - Animation & Social */}
                    <div className="flex-1 text-center lg:text-left">
                        <Lottie animationData={contact} className="w-[300px] sm:w-[400px] mx-auto lg:mx-0" />

                        <div className="mt-6">
                            <p className="text-sm text-gray-400 uppercase tracking-wider font-medium mb-3">Find me on</p>
                            <div className="flex justify-center lg:justify-start gap-3">
                                <a
                                    href="https://www.facebook.com/leonavin.singh/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500/10 hover:border-blue-500/30 transition-all duration-200"
                                >
                                    <img src={facebook} alt="Facebook" className="h-5 w-5" />
                                </a>
                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-500/10 hover:border-pink-500/30 transition-all duration-200"
                                >
                                    <img src={instagram} alt="Instagram" className="h-5 w-5" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/navinkumarsingh123/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500/10 hover:border-blue-500/30 transition-all duration-200"
                                >
                                    <img src={linkedin} alt="LinkedIn" className="h-5 w-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right - Contact Form */}
                    <div className="flex-1 w-full max-w-lg">
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-[1px]">
                            <form className="relative rounded-2xl bg-[#1e293b] p-8">
                                <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>

                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            placeholder="Your full name"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 text-sm"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            placeholder="your@email.com"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 text-sm"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            rows={4}
                                            placeholder="What would you like to say?"
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 text-sm resize-none"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 cursor-pointer"
                                    >
                                        <FaPaperPlane className="text-sm" />
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
