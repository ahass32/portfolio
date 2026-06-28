export default function Contact() {
  return (
    <section className="py-20 px-4 bg-slate-950">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Let's Work Together
        </h2>
        <p className="text-slate-300 mb-8">
          I'm always interested in hearing about new projects and opportunities.
          Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <a
            href="mailto:your.email@example.com"
            className="bg-slate-900 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition"
          >
            <h3 className="text-white font-bold mb-2">Email</h3>
            <p className="text-slate-400">your.email@example.com</p>
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition"
          >
            <h3 className="text-white font-bold mb-2">GitHub</h3>
            <p className="text-slate-400">github.com/yourname</p>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition"
          >
            <h3 className="text-white font-bold mb-2">LinkedIn</h3>
            <p className="text-slate-400">linkedin.com/in/yourname</p>
          </a>
        </div>

        <form className="bg-slate-900 rounded-lg p-8 border border-slate-700">
          <div className="mb-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="mb-6">
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="mb-6">
            <textarea
              placeholder="Your message..."
              rows={4}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            ></textarea>
          </div>
          <button className="w-full px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
