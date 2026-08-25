import Image from "next/image";
import { ScatteredLeaves } from "./DecorativeBlobs";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative py-20 border-b border-zinc-200 overflow-hidden"
    >
      <ScatteredLeaves />

      <div className="max-w-5xl mx-auto px-6 flex items-center gap-16 relative">
        {/* Left Text */}
        <div className="flex-1">
          <p className="text-sm font-medium text-teal-600 mb-3">hi, i&apos;m</p>
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Gülçin <br />
            <span style={{ color: "#5eead4" }}>Özpamuk</span>
          </h1>
          <p className="text-zinc-500 text-lg leading-relaxed mb-8 max-w-sm">
            A computer engineer transitioning into frontend development, with a
            background in data, SQL, and enterprise software.
          </p>
          <div className="flex gap-3">
            <a
              href="#projects"
              className="h-10 px-6 flex items-center rounded-full bg-zinc-900 text-white text-sm font-medium hover:opacity-90 transition"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="h-10 px-6 flex items-center rounded-full border border-zinc-300 text-sm font-medium hover:bg-zinc-50 transition"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Right — Avatar */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div
              className="w-72 h-72 rounded-full overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #5eead4, #d8b4fe)",
              }}
            >
              <Image
                src="/avatar.png"
                alt="Gülçin Özpamuk"
                width={288}
                height={288}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
