export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-700 py-8 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-slate-400 mb-4">
          © 2024 Ahmad Hassouneh. All rights reserved.
        </p>
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition"
          >
            LinkedIn
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
