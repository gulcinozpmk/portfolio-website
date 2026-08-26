import React from "react";
import { FaGraduationCap, FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { SlideIn } from "./FadeIn";

export default function Timeline() {
  return (
    <section id="timeline" className="py-16 border-b border-zinc-200">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <SlideIn delay={0}>
            <div
              className="rounded-xl border border-zinc-200 p-4 border-l-4 h-full"
              style={{ borderLeftColor: "#5eead4" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <FaGraduationCap style={{ color: "#5eead4" }} />
                <p
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "#5eead4" }}
                >
                  Education
                </p>
              </div>
              <p className="font-medium text-sm">Computer Engineering</p>
              <p className="text-sm text-zinc-500">Bilgi University</p>
            </div>
          </SlideIn>

          <SlideIn delay={0.15}>
            <div
              className="rounded-xl border border-zinc-200 p-4 border-l-4 h-full"
              style={{ borderLeftColor: "#fb923c" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <MdWork style={{ color: "#fb923c" }} />
                <p
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "#fb923c" }}
                >
                  Internship
                </p>
              </div>
              <p className="font-medium text-sm">Intern</p>
              <p className="text-sm text-zinc-500">Bosch Türkiye · 2019</p>
              <p className="text-sm text-zinc-500">Ayaz Kauçuk · 2021</p>
            </div>
          </SlideIn>

          <SlideIn delay={0.3}>
            <div
              className="rounded-xl border border-zinc-200 p-4 border-l-4 h-full"
              style={{ borderLeftColor: "#d8b4fe" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <FaBriefcase style={{ color: "#d8b4fe" }} />
                <p
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "#d8b4fe" }}
                >
                  Experience
                </p>
              </div>
              <p className="font-medium text-sm">Technical Consultant</p>
              <p className="text-sm text-zinc-500">
                Continuous Software · 2022 — present
              </p>
            </div>
          </SlideIn>

          <SlideIn delay={0.45}>
            <div
              className="rounded-xl border border-zinc-200 p-4 border-l-4 h-full"
              style={{ borderLeftColor: "#f9a8d4" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <FaMapMarkerAlt style={{ color: "#f9a8d4" }} />
                <p
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "#f9a8d4" }}
                >
                  Based in
                </p>
              </div>
              <p className="font-medium text-sm">Bursa, Turkey</p>
              <p className="text-sm text-zinc-500">Open to remote work</p>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
