import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact" className="py-16 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row items-center md:justify-between gap-8">
            <div className="relative inline-block">
              <div
                className="rounded-2xl px-6 py-5 text-center md:text-left"
                style={{ backgroundColor: "rgba(196, 181, 253, 0.5)" }}
              >
                <h2 className="text-lg font-medium mb-1">Let&apos;s Talk</h2>
                <p className="text-sm text-zinc-500">
                  For questions, collaboration, or just to say hi
                </p>
              </div>
            </div>

            <div className="flex gap-4 flex-wrap justify-center">
              <a
                href="mailto:gulcinozpamuk@gmail.com"
                className="flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 transition-colors border border-zinc-200 px-4 py-2 rounded-xl hover:shadow-md"
              >
                <FaEnvelope style={{ color: "#fb923c" }} />
                Email
              </a>
              <a
                href="https://github.com/gulcinozpmk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 transition-colors border border-zinc-200 px-4 py-2 rounded-xl hover:shadow-md"
              >
                <FaGithub style={{ color: "#171717" }} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/gülçin-özpamuk-386a77196/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 transition-colors border border-zinc-200 px-4 py-2 rounded-xl hover:shadow-md"
              >
                <FaLinkedin style={{ color: "#0077b5" }} />
                LinkedIn
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
