export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold text-blue-400">
          AH
        </a>

        <div className="hidden md:flex gap-8">
          <a href="#" className="text-slate-300 hover:text-white transition">
            Home
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition">
            Projects
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition">
            Skills
          </a>
          <a href="#" className="text-slate-300 hover:text-white transition">
            Contact
          </a>
        </div>

        <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition">
          Download CV
        </button>
      </div>
    </nav>
  );
}
