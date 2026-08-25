import { FaReact, FaGitAlt, FaDatabase } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiSupabase,
  SiTypescript,
} from "react-icons/si";
import { FadeIn } from "./FadeIn";

const skills = [
  { name: "React", icon: FaReact, color: "#5eead4" },
  { name: "Next.js", icon: SiNextdotjs, color: "#171717" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "SQL", icon: FaDatabase, color: "#fb923c" },
  { name: "Supabase", icon: SiSupabase, color: "#3ecf8e" },
  { name: "Git", icon: FaGitAlt, color: "#f1502f" },
  { name: "TypeScript", icon: SiTypescript, color: "#d8b4fe" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 border-b border-zinc-200">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <h2 className="text-lg font-medium mb-6">Skills</h2>
        <div className="flex gap-3 flex-wrap">
          {skills.map((skill, i) => (
            <FadeIn key={skill.name} delay={i * 0.08}>
              <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 px-4 py-2.5 rounded-xl hover:shadow-md transition-shadow cursor-default">
                <skill.icon size={18} style={{ color: skill.color }} />
                <span className="text-sm font-medium text-zinc-700">
                  {skill.name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
