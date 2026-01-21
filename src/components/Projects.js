import { motion } from "framer-motion";

const projects = [
  {
    title: "Insurance Hub",
    description: [
      "A full-stack insurance management platform where users can browse, compare, purchase insurance policies, submit claims, and track claim status through an intuitive dashboard."
    ],
    techStack: [
      "React",
      "Spring Boot",
      ".NET",
      "MySQL",
      "REST APIs"
    ],
    githubUrl: "",
  },
  {
    title: "Job Portal Platform",
    description: [
      "A role-based job portal system enabling recruiters to post jobs and track applications while job seekers can search, apply, and manage their applications efficiently."
    ],
    techStack: [
      "React",
      "Spring Boot",
      "MySQL",
      "JWT",
      "REST APIs"
    ],
    githubUrl: "",
  },
  {
    title: "Library Management System",
    description: [
      "A role-based library management application with separate dashboards for Admin and Users. Admin can add, remove, and issue books, manage late return fines, and approve or reject book returns based on condition. Users can request book issues and returns, track issued books, view fines, and access their borrowing history. The system prevents duplicate issue requests until the previously issued book is returned."
    ],
    techStack: [
      "React",
      "FastAPI",
      "MySQL",
      "JWT",
      "REST APIs"
    ],
    githubUrl: "",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="bg-gray-800 px-8 py-20">
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Featured Projects
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          A selection of full-stack projects showcasing my skills in React,
          backend development, and real-world problem solving.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -6 }}
            className="bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all"
          >
            {/* Title */}
            <h3 className="text-xl font-semibold mb-3 text-white">
              {project.title}
            </h3>

            {/* Description */}
            <div className="space-y-2 mb-4">
              {project.description.map((line, i) => (
                <p key={i} className="text-gray-300 text-sm leading-relaxed">
                  {line}
                </p>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs rounded-full bg-blue-600/20 text-blue-400 border border-blue-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* GitHub Link */}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-sm font-medium text-blue-400 hover:underline"
            >
              View Source Code →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
