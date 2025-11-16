import { useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import gitHubLogo from "@/assets/gitHub.png";

export default function Home() {
  // 🔒 منع السكروول
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="relative w-full h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 text-gray-800">
      {/* خلفيات */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-[-20%] left-[-20%] w-[800px] h-[800px] bg-sky-300/30 blur-[160px] rounded-full"
          animate={{ x: [0, 60, -60, 0], y: [0, 30, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-20%] right-[-20%] w-[700px] h-[700px] bg-indigo-400/30 blur-[160px] rounded-full"
          animate={{ x: [0, -60, 60, 0], y: [0, -30, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* المحتوى */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-6 max-w-4xl space-y-6"
      >
        <motion.img
          src={gitHubLogo}
          alt="GitHub Logo"
          className="w-20 h-20 mx-auto"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        />

        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-transparent bg-clip-text">
          Welcome to GitHub Explorer
        </h1>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Discover developers and explore open-source work from around the world
          🌍.
        </p>

        <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
          <Link to="/users">
            <Button className="px-10 py-5 rounded-full text-white bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md hover:shadow-xl transition-all">
              Browse GitHub Users →
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
