import Navbar from '@/app/components/Navbar';
import Hero from '@/app/components/Hero';
import Projects from '@/app/components/Projects';
import Experience from '@/app/components/Experience';
import Skills from '@/app/components/Skills';
import Contact from '@/app/components/Contact';

function Wave({
  id,
  path,
  colors,
}: {
  id: string;
  path: string;
  colors: [string, string, string];
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: 1180,
        margin: '0 auto',
        padding: '0 24px',
      }}
    >
      <svg
        viewBox="0 0 1180 50"
        preserveAspectRatio="none"
        style={{ display: 'block', width: '100%', height: 42 }}
      >
        <path
          d={path}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
        <defs>
          <linearGradient
            id={id}
            x1="0"
            y1="0"
            x2="1180"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={colors[0]} />
            <stop offset="0.5" stopColor={colors[1]} />
            <stop offset="1" stopColor={colors[2]} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <main style={{ background: '#0d0d14', color: '#f0f0f5' }}>
      <Navbar />
      <Hero />
      <Wave
        id="wv1"
        path="M0,30 C200,50 360,8 590,24 C820,40 980,52 1180,24"
        colors={['#8b5cf6', '#06b6d4', '#f59e0b']}
      />
      <Projects />
      <Wave
        id="wv2"
        path="M0,26 C220,8 380,48 600,30 C820,12 1000,40 1180,28"
        colors={['#06b6d4', '#8b5cf6', '#f59e0b']}
      />
      <Experience />
      <Wave
        id="wv3"
        path="M0,30 C200,50 360,8 590,24 C820,40 980,52 1180,24"
        colors={['#f59e0b', '#8b5cf6', '#06b6d4']}
      />
      <Skills />
      <Wave
        id="wv4"
        path="M0,26 C220,8 380,48 600,30 C820,12 1000,40 1180,28"
        colors={['#8b5cf6', '#06b6d4', '#f59e0b']}
      />
      <Contact />
    </main>
  );
}
