import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  return (
      <div className="text-center p-8 space-y-4 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]">
        <motion.h1
            className="text-9xl font-bold text-white"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
        >
            Hello, I'm Sherin!
        </motion.h1>

        <motion.h5
          className="text-lg text-white"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Typewriter
            words={[
              "I'm glad you're here. I build full-stack apps and I'm passionate about learning modern tools."
            ]}
            loop={1}
            cursor={false}
            cursorStyle="|"
            typeSpeed={40}
            deleteSpeed={0}
            delaySpeed={2000}
            onLoopDone={() => setShowSecondLine(true)}
          />
          <br />
        </motion.h5>

        <a
          href="/resume/resume.pdf"
          target="_blank"
          rel="noopener"
          className="bg-black border border-green-500 px-4 py-1 rounded font-mono text-green-400 hover:bg-green-900 transition block text-center w-50 mx-auto"
        >
          View Resume
        </a>
     </div>
  );
}
