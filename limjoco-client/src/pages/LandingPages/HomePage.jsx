import Button from '../../components/Button';

const projects = [
  {
    title: 'E-Commerce Dashboard',
    desc: 'A full-featured admin dashboard for managing products, orders, and customers built with React and Tailwind CSS.',
    tags: ['React', 'Tailwind', 'Node.js'],
    accent: '#58a6ff',
    icon: '🛒',
    stats: [{ label: 'Products', value: '1,240' }, { label: 'Orders', value: '320' }, { label: 'Revenue', value: '$48K' }],
  },
  {
    title: 'Portfolio Website',
    desc: 'A personal portfolio website showcasing projects and skills, built with React and Vite for blazing fast performance.',
    tags: ['React', 'Vite', 'CSS'],
    accent: '#39d0b8',
    icon: '💼',
    stats: [{ label: 'Pages', value: '5' }, { label: 'Load', value: '0.8s' }, { label: 'Score', value: '99%' }],
  },
  {
    title: 'Task Management App',
    desc: 'A productivity app with drag-and-drop task boards, real-time updates, and user authentication.',
    tags: ['React', 'Firebase', 'DnD'],
    accent: '#d4a843',
    icon: '✅',
    stats: [{ label: 'Tasks', value: '200+' }, { label: 'Users', value: '50+' }, { label: 'Boards', value: '12' }],
  },
];

const ProjectThumbnail = ({ project }) => (
  <div style={{
    backgroundColor: '#0d1117',
    borderRadius: '10px',
    padding: '16px',
    minHeight: '160px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    border: `1px solid ${project.accent}22`,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{ display: 'flex', gap: '4px' }}>
        {['#ff5f57','#febc2e','#28c840'].map(c => (
          <div key={c} style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: c }} />
        ))}
      </div>
      <div style={{ flex: 1, height: '6px', backgroundColor: '#30363d', borderRadius: '4px' }} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '8px',
        backgroundColor: `${project.accent}22`,
        border: `1px solid ${project.accent}44`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '18px',
      }}>{project.icon}</div>
      <div>
        <div style={{ color: '#e6edf3', fontSize: '11px', fontWeight: 600 }}>{project.title}</div>
        <div style={{ color: project.accent, fontSize: '9px', fontFamily: 'monospace', marginTop: '2px' }}>v1.0.0 · live</div>
      </div>
    </div>
    <div style={{ display: 'flex', gap: '8px' }}>
      {project.stats.map(s => (
        <div key={s.label} style={{
          flex: 1, backgroundColor: '#161b22', borderRadius: '6px',
          padding: '6px 8px', border: '1px solid #30363d', textAlign: 'center',
        }}>
          <div style={{ color: project.accent, fontSize: '12px', fontWeight: 700 }}>{s.value}</div>
          <div style={{ color: '#484f58', fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>{s.label}</div>
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: '32px' }}>
      {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
        <div key={i} style={{
          flex: 1, height: `${h}%`, borderRadius: '3px 3px 0 0',
          backgroundColor: i === 5 ? project.accent : `${project.accent}33`,
        }} />
      ))}
    </div>
  </div>
);

const HomePage = () => {
  return (
    <div className="flex w-full flex-col gap-6">

      {/* Hero Section */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'center' }}>
          
          {/* Left: Text */}
          <div>
            <p className="eyebrow">React.js Developer</p>
            <h1 style={{ color: '#e6edf3' }} className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
              Hi! I'm John Lorenzo C. Limjoco
            </h1>
            <p style={{ color: '#8b949e' }} className="mt-4 max-w-lg text-sm leading-7 sm:text-base">
              I'm a React.js developer passionate about building clean, responsive, and
              user-friendly web applications. I focus on writing maintainable code and crafting
              seamless digital experiences that look great and perform even better.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/about" variant="primary">About Me</Button>
              <Button to="/articles" variant="secondary">View Projects</Button>
            </div>
          </div>

          {/* Right: Photo — pushed to far right */}
          <div style={{
            width: '340px',
            borderRadius: '16px',
            border: '1px solid #30363d',
            overflow: 'hidden',
            aspectRatio: '4/5',
            flexShrink: 0,
            marginLeft: 'auto',
          }}>
            <img
              src="/profile.jpg"
              alt="John Lorenzo C. Limjoco"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        </div>
      </section>

      {/* KPI Section */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">By The Numbers</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">What I've accomplished so far</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="kpi-block"><p className="kpi-number">3+</p><p className="kpi-label">Years Experience</p></div>
            <div className="kpi-block"><p className="kpi-number">20+</p><p className="kpi-label">Projects Built</p></div>
            <div className="kpi-block"><p className="kpi-number">15+</p><p className="kpi-label">Happy Clients</p></div>
            <div className="kpi-block"><p className="kpi-number">10+</p><p className="kpi-label">Technologies</p></div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">Featured Work</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">Projects I've built</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="card">
                <ProjectThumbnail project={project} />
                <h3 style={{ color: '#e6edf3' }} className="mt-4 text-lg font-semibold">{project.title}</h3>
                <p style={{ color: '#8b949e' }} className="mt-3 text-sm leading-6">{project.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="badge badge-blue">{tag}</span>
                  ))}
                </div>
                <div className="mt-4">
                  <Button variant="primary">View Project</Button>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button to="/articles" variant="secondary">See All Projects</Button>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">Tech Stack</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">Technologies I work with</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Node.js', 'Git', 'Vite', 'Figma', 'REST APIs', 'Firebase'].map((skill) => (
              <span key={skill} className="badge badge-teal" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
