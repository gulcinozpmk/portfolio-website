import { FaDatabase, FaReact, FaHtml5 } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 border-b border-zinc-200 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <FadeIn>
          {/* upper - icon left, text right (for mobile it is under) */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center mb-0">
            {/* Sol — ikonlar */}
            <div className="flex-1 flex justify-center md:justify-start">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 z-10">
                <div
                  className="absolute inset-0 rounded-3xl opacity-20"
                  style={{
                    background: "#5eead4",
                  }}
                ></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="flex gap-4">
                    <FaDatabase
                      size={28}
                      style={{ color: "#5eead4" }}
                      className="sm:w-8 sm:h-8"
                    />
                    <FaReact
                      size={28}
                      style={{ color: "#d8b4fe" }}
                      className="sm:w-8 sm:h-8"
                    />
                  </div>
                  <div className="flex gap-4">
                    <FaHtml5
                      size={28}
                      style={{ color: "#fb923c" }}
                      className="sm:w-8 sm:h-8"
                    />
                    <SiNextdotjs
                      size={28}
                      className="text-zinc-700 sm:w-8 sm:h-8"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* right - text */}
            <div className="flex-1 relative z-10 text-center md:text-left">
              <h2 className="text-lg font-medium mb-4">About</h2>
              <p className="text-zinc-600 leading-relaxed">
                My journey started with data and processes. I currently work as
                a technical consultant on a PPM platform, writing SQL to solve
                complex data structures and building dashboards and reporting
                solutions. But my real passion is on the frontend side: building
                the part the user actually sees and touches. Understanding
                backend logic and data gives me a different perspective when
                approaching the frontend.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
