import Navbar from "../components/Navbar";
import Image from "next/image";
import profilePic from "../../public/profile.png";
import { FaEnvelope, FaPhone, FaGlobe, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const Contact = () => {
  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <Image
                  src={profilePic}
                  alt="Belay Basa Ashagry"
                  width={160}
                  height={160}
                  className="rounded-full border-4 border-white shadow-lg"
                  priority
                />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-1">Belay Basa Ashagry</h1>
                <p className="text-xl text-indigo-100 mb-4">
                  Full Stack Developer | Let's Connect
                </p>
                <div className="flex flex-wrap gap-2">
                  <a 
                    href="mailto:belay.unix@gmail.com" 
                    className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/30 transition"
                  >
                    <FaEnvelope /> Email
                  </a>
                  <a 
                    href="tel:+251900766703" 
                    className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/30 transition"
                  >
                    <FaPhone /> Call
                  </a>
                  <a 
                    href="https://belay-basa-x8fb.vercel.app/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/30 transition"
                  >
                    <FaGlobe /> Portfolio
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            {/* Contact Information */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Contact Information</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Email */}
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-indigo-300 transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-100 p-3 rounded-full">
                      <FaEnvelope className="text-indigo-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-700">Email</h3>
                      <a 
                        href="mailto:belay.unix@gmail.com" 
                        className="text-indigo-600 hover:underline break-all"
                      >
                        belay.unix@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-indigo-300 transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-100 p-3 rounded-full">
                      <FaPhone className="text-indigo-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-700">Phone</h3>
                      <a 
                        href="tel:+251900766703" 
                        className="text-indigo-600 hover:underline"
                      >
                        +251 900 766 703
                      </a>
                    </div>
                  </div>
                </div>

                {/* Portfolio */}
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-indigo-300 transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-100 p-3 rounded-full">
                      <FaGlobe className="text-indigo-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-700">Portfolio</h3>
                      <a 
                        href="https://belay-basa-x8fb.vercel.app/" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline flex items-center gap-1"
                      >
                        belay-basa-x8fb.vercel.app <FiExternalLink className="text-sm" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-indigo-300 transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-100 p-3 rounded-full">
                      <FaLinkedin className="text-indigo-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-700">Social Media</h3>
                      <div className="flex gap-4 mt-2">
                        <a href="#" className="text-gray-600 hover:text-indigo-600 transition">
                          <FaLinkedin className="text-xl" />
                        </a>
                        <a href="#" className="text-gray-600 hover:text-indigo-600 transition">
                          <FaGithub className="text-xl" />
                        </a>
                        <a href="#" className="text-gray-600 hover:text-indigo-600 transition">
                          <FaTwitter className="text-xl" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Form */}
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Send Me a Message</h2>
              
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition shadow-md hover:shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </section>

            {/* Final Note */}
            <div className="mt-12 text-center bg-indigo-50 p-6 rounded-xl">
              <p className="text-indigo-800">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;