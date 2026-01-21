import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-6xl font-bold"
      >
        Hi, I'm Ajinkya Pramod Purekar 👋
      </motion.h1>
      <p className="mt-4 text-gray-300">Full Stack Developer | React | Spring Boot | FastAPI</p>
      <a
        href="/Ajinkya_Purekar.pdf"
        download
        className="mt-6 bg-blue-600 px-6 py-3 rounded"
      >
        Download Resume
      </a>
    </section>
  );
}