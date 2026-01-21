import { motion } from "framer-motion";

export default function Education() {
  return (
    <section
      id="education"
      className="px-6 md:px-8 py-20 max-w-5xl mx-auto"
    >
      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-16 text-center"
      >
        Education
      </motion.h2>

      {/* Timeline Container */}
      <div className="relative border-l border-gray-700 ml-4">

        {/* B.Tech */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-14 ml-8 relative"
        >
          {/* Dot */}
          <span className="absolute -left-[42px] top-2 w-4 h-4 bg-blue-500 rounded-full"></span>

          <div className="bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold">
              Bachelor of Technology (B.Tech)
            </h3>
            <p className="text-gray-300 mt-1">
              Computer Science and Engineering
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Annasaheb Dange College of Engineering and Technology • 2020 – 2024
            </p>

            <p className="text-gray-300 mt-2">
              <span className="font-medium">CGPA:</span> 7.32
            </p>

            <div className="mt-4">
              <p className="font-medium mb-2">Relevant Coursework:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li>Data Structures & Algorithms</li>
                <li>Object-Oriented Programming</li>
                <li>Database Management Systems</li>
                <li>Operating Systems</li>
                <li>Computer Networks</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* PG-DAC */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="ml-8 relative"
        >
          {/* Dot */}
          <span className="absolute -left-[42px] top-2 w-4 h-4 bg-green-500 rounded-full"></span>

          <div className="bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold">
              Post Graduate Diploma in Advanced Computing (PG-DAC)
            </h3>
            <p className="text-gray-300 mt-1">
              Centre for Development of Advanced Computing (CDAC)
            </p>
            <p className="text-gray-400 text-sm mt-1">
              2024 – 2025
            </p>

            <p className="text-gray-300 mt-2">
              <span className="font-medium">Grade:</span> B
            </p>

            <div className="mt-4">
              <p className="font-medium mb-2">Key Focus:</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                <li>Java & Spring Boot</li>
                <li>Data Structures & Algorithms</li>
                <li>Database Management Systems</li>
                <li>Web Development (React, REST APIs)</li>
              </ul>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
