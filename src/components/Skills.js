import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const skillData = {
  frontend: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  backend: ["Java", "Spring Boot","Spring Framework", "Python", "FastAPI", "REST APIs"],
  databases: ["SQL Server","MySQL", "PostgreSQL", "Database Design"],
  tools: ["Git/GitHub", "VS Code", "Postman", "Docker", "Eclipse"]
};

const tabs = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools & Technology" }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");

  return (
    <section id="skills" className="px-8 py-20 bg-gray-900">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-center mb-10"
        >
          Skills
        </motion.h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-full border transition
                ${
                  activeTab === tab.id
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "border-gray-600 text-gray-300 hover:border-blue-400 hover:text-blue-400"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skill Content */}
        <div className="bg-gray-800 rounded-xl p-8 shadow-lg">
          <AnimatePresence mode="wait">
            <motion.ul
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
            >
              {skillData[activeTab].map((skill, index) => (
                <li
                  key={index}
                  className="bg-gray-900 rounded-lg py-3 text-center text-gray-200 font-medium"
                >
                  {skill}
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
