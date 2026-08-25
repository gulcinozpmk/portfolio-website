export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a
          href="#hero"
          className="font-medium text-sm hover:opacity-70 transition-opacity"
        >
          Gülçin Özpamuk
        </a>
        <div className="flex gap-6 text-sm text-zinc-600">
          <a href="#about" className="hover:text-zinc-900 transition-colors">
            About
          </a>
          <a href="#timeline" className="hover:text-zinc-900 transition-colors">
            Timeline
          </a>
          <a href="#projects" className="hover:text-zinc-900 transition-colors">
            Projects
          </a>

          <a href="#skills" className="hover:text-zinc-900 transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-zinc-900 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
