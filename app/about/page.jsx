import Navbar from "../components/Navbar";
import Image from "next/image";
import profilePic from "../../public/profile.png";
import { FaLaravel, FaReact, FaGithub, FaServer } from "react-icons/fa";
import { SiNextdotjs, SiVercel, SiCpanel } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";

const About = () => {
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
                  alt="Belay Basa"
                  width={160}
                  height={160}
                  className="rounded-full border-4 border-white shadow-lg"
                  priority
                />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Belay Basa</h1>
                <p className="text-xl text-indigo-100 mb-4">
                  Full Stack Developer | Problem Solver
                </p>
                <div className="flex flex-wrap gap-4">
                  <span className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                    <FaLaravel className="text-red-500" /> Laravel
                  </span>
                  <span className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                    <FaReact className="text-blue-400" /> React
                  </span>
                  <span className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                    <SiNextdotjs /> Next.js
                  </span>
                  <span className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm">
                    <SiVercel /> Vercel
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            {/* Introduction */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">About Me</h2>
              <div className="prose prose-indigo max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  I'm a passionate full-stack developer with expertise in both frontend and backend technologies. 
                  My journey involves overcoming complex deployment challenges and building seamless web applications.
                  I thrive on solving real-world problems through code and continuously expanding my technical knowledge.
                </p>
              </div>
            </section>

            {/* Deployment Journeys */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Laravel Journey */}
              <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <FaLaravel className="text-red-500 text-2xl" />
                  <h2 className="text-xl font-bold text-gray-800">Laravel API Deployment on cPanel</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center text-sm">1</span>
                      Initial Struggle
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Uploaded Laravel project to cPanel but faced multiple errors including missing Composer commands and PHP version mismatches. Postman returned 404 errors.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center text-sm">2</span>
                      Fixing PHP and Composer
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Upgraded PHP to 8.2, manually uploaded vendor folder, cleared caches, and set proper permissions for storage and bootstrap/cache folders.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center text-sm">3</span>
                      Subdomain Configuration
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Pointed subdomain <code className="bg-gray-100 px-1 rounded">glam.enechawetshop.com</code> to Laravel's <code className="bg-gray-100 px-1 rounded">public/</code> folder and verified .htaccess configuration.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm">4</span>
                      Successful Deployment
                    </h3>
                    <p className="text-gray-600 text-sm">
                      All routes worked perfectly, Postman API tests returned valid responses, and React frontend communicated seamlessly with the Laravel API.
                    </p>
                  </div>
                </div>
              </section>

              {/* Next.js Journey */}
              <section className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <SiNextdotjs className="text-black text-2xl" />
                  <h2 className="text-xl font-bold text-gray-800">Next.js Deployment on Vercel</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center text-sm">1</span>
                      GitHub Integration
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Connected my GitHub repository to Vercel for continuous deployment. Pushes to main branch automatically trigger builds.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center text-sm">2</span>
                      Environment Configuration
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Set up environment variables in Vercel dashboard to match local development settings for seamless transition.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center text-sm">3</span>
                      Build Optimization
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Configured Next.js build settings in <code className="bg-gray-100 px-1 rounded">vercel.json</code> to optimize performance and enable server-side rendering.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-500">
                    <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
                      <span className="w-6 h-6 bg-green-100 text-green-800 rounded-full flex items-center justify-center text-sm">4</span>
                      Successful Deployment
                    </h3>
                    <p className="text-gray-600 text-sm">
                      The Next.js application is now live on Vercel with automatic CI/CD, global CDN distribution, and excellent performance metrics.
                    </p>
                    <a 
                      href="https://github.com/bibell/backend_laravel.git" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center text-sm text-indigo-600 hover:underline"
                    >
                      View GitHub Repository <FiExternalLink className="ml-1" />
                    </a>
                  </div>
                </div>
              </section>
            </div>

            {/* Key Takeaways */}
            <section className="bg-indigo-50 rounded-xl p-6 mb-8">
              <h2 className="text-xl font-bold text-indigo-800 mb-4">Key Takeaways</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <FaServer className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Server Configuration</h3>
                    <p className="text-gray-600 text-sm">
                      Learned the importance of proper server setup, PHP version management, and directory structure in production environments.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <SiCpanel className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">cPanel Management</h3>
                    <p className="text-gray-600 text-sm">
                      Gained hands-on experience with cPanel configurations, subdomain setups, and file permissions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <SiVercel className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Modern Deployment</h3>
                    <p className="text-gray-600 text-sm">
                      Mastered Vercel's deployment workflow for Next.js applications with automatic builds and global CDN.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <FaGithub className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">CI/CD Integration</h3>
                    <p className="text-gray-600 text-sm">
                      Implemented continuous integration and deployment pipelines connecting GitHub with both cPanel and Vercel.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Final Thoughts */}
            <section className="text-center">
              <p className="text-gray-700 text-lg mb-6">
                These deployment journeys have significantly enhanced my understanding of full-stack development and production environments. Each challenge overcome has made me a more resilient and capable developer.
              </p>
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full">
                <span className="text-xl">🚀</span>
                <span>Ready for the next challenge!</span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;