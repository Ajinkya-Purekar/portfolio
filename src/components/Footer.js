import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 px-6 py-12">
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-3 text-center md:text-left">

        {/* Brand / Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Ajinkya</h3>
          <p className="text-gray-400 text-sm">
            Full Stack Developer passionate about building scalable and
            user-friendly applications.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#skills" className="hover:text-white">Skills</a></li>
            <li><a href="#projects" className="hover:text-white">Projects</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Optional Links */}
        <div>
          <h4 className="font-semibold mb-4">Connect</h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a
                href="https://www.instagram.com/ajinkya_3873"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Ajinkya-Purekar"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/ajinkya-purekar"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom line */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center text-gray-500 text-sm mt-10"
      >
        © {new Date().getFullYear()} Ajinkya. All rights reserved.
      </motion.div>
    </footer>
  );
}
