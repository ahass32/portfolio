export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
          Ahmad Hassouneh
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 mb-8">
          Full Stack Developer | UI/UX Enthusiast | Problem Solver
        </p>
        <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto">
          I craft beautiful, functional web experiences using modern
          technologies and design principles.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition transform hover:scale-105">
            View My Work
          </button>
          <button className="px-8 py-3 border-2 border-blue-600 text-blue-400 hover:bg-blue-600/10 rounded-lg font-semibold transition">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
}
