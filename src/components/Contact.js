import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-800 px-8 py-24">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-center mb-4"

          
        >
            Let’s build something great together.
           
        </motion.h2>
            <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto">
                Ready to bring your ideas to life? I'm always excited to discuss new opportunities and innovative projects.
            </p>
          
        

        {/* Main Heading */}
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center mb-4"
        >

          Get In Touch
        </motion.h2>

        <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto">
          I’m open to full-time opportunities, internships, and freelance work.
          If you have a project in mind or just want to connect, feel free to reach out.
        </p>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-gray-900 p-8 rounded-xl shadow-lg"
          >
            <div className="mb-6">
              <label className="block mb-2 text-sm">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 text-sm">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 text-sm">Message</label>
              <textarea
                rows="4"
                placeholder="Your message..."
                className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded font-medium"
            >
              Send Message
            </button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-gray-300">ajinkyappurekar@email.com</p>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2">GitHub</h3>
              <a
                href="https://github.com/Ajinkya-Purekar"
                target="_blank" rel="noreferrer"
                className="text-blue-400"
              >
                github.com/Ajinkya-Purekar
              </a>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2">LinkedIn</h3>
              <a
                href="https://linkedin.com/in/ajinkya-purekar"
                target="_blank" rel="noreferrer"
                className="text-blue-400"
              >
                linkedin.com/in/ajinkya-purekar
              </a>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
              <h3 className="font-semibold mb-2">Location</h3>
              <p className="text-gray-300">Kolhapur-India · Open to Remote</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
