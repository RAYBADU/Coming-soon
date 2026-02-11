import { motion } from "framer-motion";
import { useState } from "react";

const Hero = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleClick = () => {
    if (!email) {
      setError("Please enter a valid email address.");
    } else {
      setError("");
      alert("Thank you for your interest! We'll notify you when we launch.");
    }
  };

  return (
    <div className="grid place-items-center h-screen px-4 font-[poppins]">
      <div className="text-center">
        <motion.i
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ opacity: 1, rotate: 270 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          className="fa-solid fa-arrows-rotate text-white text-2xl max-md:text-xl pb-8"
        ></motion.i>
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white text-5xl max-md:text-3xl font-bold "
        >
          Coming Soon
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-white/60 text-md max-md:text-sm  mt-4"
        >
          {" "}
          Get ready everyone! We're working hard to bring you something amazing!
        </motion.p>

        {/* input */}
        <div className="mt-8 flex justify-center items-center space-x-2">
          <input
            required
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-md border border-white/80 placeholder-white/60 max-md:text-sm text-white/80"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            onClick={handleClick}
            className="px-4 py-2 bg-white text-black rounded-sm cursor-pointer hover:bg-white/80 transition-colors duration-300 max-md:text-sm"
          >
            Notify Me
          </button>
        </div>
        {error && <p className="text-red-400 mt-6">{error}</p>}

        <div className="flex justify-center items-center space-x-4 mt-8">
          <a
            href="https://github.com/RAYBADU?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-github text-white text-2xl max-md:text-xl mt-8 cursor-pointer"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
