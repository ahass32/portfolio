const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce platform with Next.js and Stripe integration',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Stripe', 'MongoDB'],
    link: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description:
      'Collaborative task management with real-time updates using WebSockets',
    tags: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
    link: '#',
  },
  {
    id: 3,
    title: 'AI Chat Interface',
    description:
      'Modern chat application powered by Claude AI with streaming responses',
    tags: ['Next.js', 'Claude API', 'TypeScript', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 4,
    title: 'Data Visualization Dashboard',
    description: 'Interactive dashboard with real-time data visualization',
    tags: ['React', 'D3.js', 'Express', 'PostgreSQL'],
    link: '#',
  },
];

export default function Projects() {
  return (
    <section className="py-20 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900 border border-slate-700 rounded-lg p-6 hover:border-blue-500 transition group"
            >
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
                {project.title}
              </h3>
              <p className="text-slate-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-600/20 text-blue-400 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                className="text-blue-400 hover:text-blue-300 transition inline-flex items-center"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
