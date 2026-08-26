import { FaRobot, FaLock } from "react-icons/fa";
import { SiReact } from "react-icons/si";
import { Leaf, LEAF_2, LEAF_3 } from "./DecorativeBlobs";
import FadeIn from "./FadeIn";

const projects = [
  {
    title: "Puskul Design",
    description:
      "A full e-commerce and inventory management dashboard for handmade products. Built with React, Supabase, and deployed on Vercel.",
    tags: ["React", "Supabase", "Vercel", "Tailwind CSS"],
    featured: true,
    githubUrl: "https://github.com/gulcinozpmk/puskul-design-stok-takip",
    icon: SiReact,
    iconColor: "#5eead4",
  },
  {
    title: "bilgibot",
    description:
      "A chatbot built as a graduation thesis project. Answers questions using a knowledge base.",
    tags: ["Python"],
    featured: false,
    githubUrl: "https://github.com/gulcinozpmk/bilgibot",
    icon: FaRobot,
    iconColor: "#d8b4fe",
  },
  {
    title: "Login & Register",
    description: "Login and register pages with JWT token authentication.",
    tags: ["JavaScript", "JWT"],
    featured: false,
    githubUrl: "https://github.com/gulcinozpmk/Login-Register",
    icon: FaLock,
    iconColor: "#fb923c",
  },
];

export default function Projects() {
  const featuredProject = projects.find((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-16 border-b border-zinc-200 relative overflow-hidden"
    >
      <Leaf
        color="#c4b5fd"
        x={-30}
        y={50}
        size={100}
        rotate={-200}
        opacity={0.22}
      />
      <Leaf
        path={LEAF_2}
        color="#5eead4"
        x={"calc(100% - 150px)"}
        y={350}
        size={200}
        rotate={-10}
        opacity={0.15}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <FadeIn>
          <h2 className="text-lg font-medium mb-1">Projects</h2>
          <p className="text-sm text-zinc-500 mb-6">
            Side projects and experiments
          </p>
        </FadeIn>

        <div className="flex flex-col gap-6">
          {/* Featured */}
          {featuredProject && (
            <FadeIn delay={0.1}>
              <div className="rounded-xl border-2 border-teal-400 bg-teal-50 p-6 relative overflow-hidden">
                <Leaf
                  color="#5eead4"
                  x={"calc(100% - 50px)"}
                  y={-25}
                  size={90}
                  rotate={40}
                  opacity={0.3}
                />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <featuredProject.icon
                        size={24}
                        style={{ color: featuredProject.iconColor }}
                      />
                      <h3 className="font-semibold text-lg">
                        {featuredProject.title}
                      </h3>
                    </div>
                    <span className="text-xs bg-teal-100 text-teal-700 px-3 py-1 rounded-full">
                      Featured
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                    {featuredProject.description}
                  </p>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {featuredProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs border border-teal-300 text-teal-700 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={featuredProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-teal-600 hover:text-teal-800 transition-colors"
                  >
                    GitHub →
                  </a>
                </div>
              </div>
            </FadeIn>
          )}

          {/* Other projects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherProjects.map((project, i) => (
              <FadeIn
                key={project.title}
                delay={0.2 + i * 0.1}
                className="h-full"
              >
                <div
                  key={project.title}
                  className="rounded-xl border border-zinc-200 p-5 hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden h-full"
                >
                  {i === 1 && (
                    <Leaf
                      path={LEAF_3}
                      color="#fb923c"
                      x={-15}
                      y={"calc(100% - 50px)"}
                      size={70}
                      rotate={-10}
                      opacity={0.2}
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <project.icon
                        size={18}
                        style={{ color: project.iconColor }}
                      />
                      <h3 className="font-medium">{project.title}</h3>
                    </div>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex gap-2 flex-wrap mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs border border-zinc-200 text-zinc-500 px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                      GitHub →
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
