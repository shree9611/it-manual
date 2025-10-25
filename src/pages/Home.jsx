import AccordionTOC from "../components/AccordionTOC";
import Footer from "../components/Footer";
import manualPDF from "../assets/IT_Lab_Manual.pdf";
import { 
  FaLaptopCode, 
  FaCloud, 
  FaRobot, 
  FaDatabase, 
  FaServer, 
  FaCogs, 
  FaNetworkWired,
  FaCode,
  FaShieldAlt,
  FaMicrochip,
  FaBug,
  FaCloudUploadAlt,
  FaWifi,
  FaKeyboard
} from "react-icons/fa";

const Home = () => (
  <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-50 via-white to-blue-100 py-10 px-4">

    {/* Decorative Floating Blobs */}
    <div className="absolute top-[-50px] left-[-50px] w-72 h-72 bg-purple-300 rounded-full opacity-40 animate-blob mix-blend-multiply filter blur-2xl"></div>
    <div className="absolute top-1/3 right-[-80px] w-96 h-96 bg-pink-300 rounded-full opacity-30 animate-blob animation-delay-2000 mix-blend-multiply filter blur-3xl"></div>
    <div className="absolute bottom-[-60px] left-1/4 w-80 h-80 bg-yellow-300 rounded-full opacity-30 animate-blob animation-delay-4000 mix-blend-multiply filter blur-2xl"></div>

    {/* Floating icons - Right Side */}
    <FaLaptopCode className="absolute top-20 right-10 text-indigo-300 text-4xl animate-spin-slow opacity-50" />
    <FaCloud className="absolute top-60 right-20 text-blue-300 text-5xl animate-bounce-slow opacity-40" />
    <FaRobot className="absolute top-96 right-5 text-pink-300 text-3xl animate-pulse opacity-50" />
    <FaDatabase className="absolute bottom-40 right-10 text-yellow-300 text-4xl animate-spin-slow opacity-50" />
    <FaServer className="absolute bottom-20 right-32 text-green-300 text-5xl animate-bounce-slow opacity-40" />
    <FaCogs className="absolute bottom-60 right-24 text-purple-300 text-4xl animate-pulse opacity-50" />
    <FaNetworkWired className="absolute top-40 right-32 text-orange-300 text-4xl animate-spin-slow opacity-50" />

    {/* Floating icons - Left Side */}
    <FaCode className="absolute top-32 left-5 text-red-300 text-4xl animate-spin-slow opacity-50" />
    <FaShieldAlt className="absolute top-64 left-20 text-green-300 text-5xl animate-bounce-slow opacity-40" />
    <FaMicrochip className="absolute bottom-32 left-10 text-yellow-300 text-4xl animate-pulse opacity-50" />
    <FaBug className="absolute bottom-60 left-24 text-pink-300 text-3xl animate-bounce-slow opacity-50" />
    <FaCloudUploadAlt className="absolute top-10 left-32 text-blue-300 text-4xl animate-spin-slow opacity-50" />
    <FaWifi className="absolute bottom-20 left-32 text-indigo-300 text-5xl animate-bounce-slow opacity-40" />
    <FaKeyboard className="absolute top-80 left-10 text-purple-300 text-4xl animate-pulse opacity-50" />

    {/* Main content */}
    <div className="relative max-w-5xl mx-auto p-8 bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl border border-gray-200 z-10">
      <h1 className="text-4xl font-bold text-center mb-6 text-indigo-700">
        KARNATAKA (GOVT) POLYTECHNIC, MANGALURU
      </h1>

      <p className="mb-6 text-center text-gray-700">
        Click on any chapter below to explore experiments. Download the textbook PDF of IT Lab Questions (web manual steps may differ).
      </p>

      {/* PDF Download Button */}
      <div className="text-center mb-8">
        <a
          href={manualPDF}
          download
          className="inline-block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          📄 Download Lab Manual (PDF)
        </a>
      </div>

      {/* Accordion Table of Contents */}
      <AccordionTOC />
    </div>

    {/* Footer */}
    <Footer />

    {/* Tailwind Animations */}
    <style jsx>{`
      @keyframes blob {
        0%, 100% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
      }
      .animate-blob { animation: blob 8s infinite; }
      .animation-delay-2000 { animation-delay: 2s; }
      .animation-delay-4000 { animation-delay: 4s; }
      .animate-spin-slow { animation: spin 20s linear infinite; }
      .animate-bounce-slow { animation: bounce 5s infinite; }
      .animate-pulse { animation: pulse 2s infinite; }
    `}</style>
  </div>
);

export default Home;
