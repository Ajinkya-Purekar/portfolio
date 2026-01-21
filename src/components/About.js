import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="px-8 py-20 max-w-6xl mx-auto">
      
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-center mb-6"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="text-gray-300 text-center max-w-3xl mx-auto mb-16"
      >
        Passionate Full Stack Developer focused on building scalable, efficient,
        and user-centric web applications.
      </motion.p>

      {/* Main Content */}
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left: Journey */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-gray-800 rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-2xl font-semibold mb-4">My Journey</h3>

          <div className="space-y-4 text-gray-300 leading-relaxed">
            <p>
              I am a dedicated Full Stack Developer with hands-on experience in
              building modern web applications using React, Spring Boot, and
              REST APIs. I enjoy transforming complex requirements into clean,
              efficient solutions.
            </p>

            <p>
              After successfully completing <strong>PG-DAC at CDAC</strong>, I have strengthened
              my expertise in backend development, database design, and system architecture
              while working on real-world projects.
            </p>

            <p>
              I believe in writing maintainable code, following best practices,
              and continuously learning new technologies to stay industry-ready.
            </p>
          </div>
        </motion.div>

        {/* Right: Highlights */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {[
            {
              title: "Professional Mindset",
              desc: "Focused on delivering reliable, high-quality solutions with attention to detail and performance.",
            },
            {
              title: "Goal-Oriented",
              desc: "Driven by clear objectives, structured planning, and consistent execution.",
            },
            {
              title: "Passionate Learner",
              desc: "Continuously improving skills and adapting to new tools, frameworks, and technologies.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-800 p-6 rounded-xl shadow hover:shadow-xl transition"
            >
              <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
              <p className="text-gray-300">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Tech Stack Pills
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-16 flex flex-wrap justify-center gap-4"
      >
        {[
          "React",
          "JavaScript",
          "Java",
          "Spring Boot",
          "REST APIs",
          "MySQL",
          "Git",
        ].map((tech) => (
          <span
            key={tech}
            className="px-5 py-2 bg-blue-600/20 text-blue-400 rounded-full text-sm font-medium"
          >
            {tech}
          </span>
        ))}
      </motion.div> */}
    </section>
  );
}
