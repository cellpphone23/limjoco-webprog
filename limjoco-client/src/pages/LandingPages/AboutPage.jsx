import Button from '../../components/Button';

const skills = [
  { category: 'Frontend', items: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { category: 'Backend & Tools', items: ['Node.js', 'Firebase', 'REST APIs', 'Git', 'Vite', 'Figma'] },
];

const experience = [
  {
    role: 'Frontend Developer',
    company: 'Freelance',
    period: '2022 — Present',
    desc: 'Building responsive web applications and dashboards for clients using React.js, Tailwind CSS, and modern JavaScript.',
  },
  {
    role: 'Junior Web Developer',
    company: 'Local Tech Agency',
    period: '2021 — 2022',
    desc: 'Developed and maintained client websites, collaborated with designers to implement UI components and improve performance.',
  },
];

const education = [
  {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Abra State Institute of Sciences and Technology',
    period: '2019 — 2023',
    icon: '🎓',
  },
  {
    degree: 'React.js Development Certification',
    school: 'freeCodeCamp',
    period: '2022',
    icon: '📜',
  },
  {
    degree: 'JavaScript Algorithms & Data Structures',
    school: 'freeCodeCamp',
    period: '2021',
    icon: '📜',
  },
];

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">

      {/* Hero Section */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-2 lg:items-center">

          <div style={{
            borderRadius: '16px',
            border: '1px solid #30363d',
            overflow: 'hidden',
            aspectRatio: '4/5',
            maxHeight: '480px',
          }}>
            <img
              src="/profile.jpg"
              alt="John Lorenzo C. Limjoco"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          <div>
            <p className="eyebrow">About Me</p>
            <h1 style={{ color: '#e6edf3' }} className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
              Crafting digital experiences one component at a time.
            </h1>
            <p style={{ color: '#8b949e' }} className="mt-4 max-w-lg text-sm leading-7 sm:text-base">
              I'm John Lorenzo C. Limjoco, a React.js developer based in the Philippines with 3+ years
              of experience building modern, responsive, and performant web applications. I'm passionate
              about clean code, great UI, and delivering real value through technology.
            </p>
            <p style={{ color: '#8b949e' }} className="mt-3 max-w-lg text-sm leading-7 sm:text-base">
              When I'm not coding, I enjoy exploring new tools, contributing to projects, and
              continuously sharpening my skills to stay ahead in the ever-evolving web ecosystem.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/" variant="primary">Back Home</Button>
              <Button to="/articles" variant="secondary">View Projects</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">Profile Overview</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">Quick summary</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="kpi-block"><p className="kpi-number">3+</p><p className="kpi-label">Years Experience</p></div>
            <div className="kpi-block"><p className="kpi-number">20+</p><p className="kpi-label">Projects Built</p></div>
            <div className="kpi-block"><p className="kpi-number">15+</p><p className="kpi-label">Happy Clients</p></div>
            <div className="kpi-block"><p className="kpi-number">10+</p><p className="kpi-label">Technologies</p></div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">Skills</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">Technologies I work with</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map((group) => (
              <div key={group.category} className="card">
                <p style={{ color: '#58a6ff', fontSize: '0.7rem', fontFamily: 'DM Mono, monospace', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '1rem' }}>
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span key={skill} className="badge badge-teal" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">Experience</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">Where I've worked</h2>
          </div>
          <div className="flex flex-col gap-4">
            {experience.map((job) => (
              <div key={job.role} className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{
                  minWidth: '44px', height: '44px', borderRadius: '10px',
                  backgroundColor: 'rgba(88,166,255,0.1)', border: '1px solid rgba(88,166,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
                }}>💻</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <h3 style={{ color: '#e6edf3', fontWeight: 600, fontSize: '1rem' }}>{job.role}</h3>
                    <span style={{ color: '#484f58', fontSize: '0.75rem', fontFamily: 'DM Mono, monospace' }}>{job.period}</span>
                  </div>
                  <p style={{ color: '#58a6ff', fontSize: '0.8rem', marginTop: '2px' }}>{job.company}</p>
                  <p style={{ color: '#8b949e', fontSize: '0.875rem', lineHeight: '1.7', marginTop: '8px' }}>{job.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">Education & Certifications</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">My academic background</h2>
          </div>
          <div className="flex flex-col gap-4">
            {education.map((item) => (
              <div key={item.degree} className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{
                  minWidth: '44px', height: '44px', borderRadius: '10px',
                  backgroundColor: 'rgba(57,208,184,0.1)', border: '1px solid rgba(57,208,184,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
                }}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                    <h3 style={{ color: '#e6edf3', fontWeight: 600, fontSize: '1rem' }}>{item.degree}</h3>
                    <span style={{ color: '#484f58', fontSize: '0.75rem', fontFamily: 'DM Mono, monospace' }}>{item.period}</span>
                  </div>
                  <p style={{ color: '#39d0b8', fontSize: '0.8rem', marginTop: '2px' }}>{item.school}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
