import Button from '../components/Button';

const articles = [
  {
    number: 'Article 01',
    title: 'Getting Started with React.js',
    desc: 'A beginner-friendly guide to setting up your first React project, understanding components, props, and state management.',
    tags: ['React', 'JavaScript', 'Beginner'],
    accent: '#58a6ff',
    date: 'Jan 2024',
  },
  {
    number: 'Article 02',
    title: 'Building Responsive UIs with Tailwind CSS',
    desc: 'How to use Tailwind CSS utility classes to build clean, responsive layouts without writing a single line of custom CSS.',
    tags: ['Tailwind', 'CSS', 'UI'],
    accent: '#39d0b8',
    date: 'Mar 2024',
  },
  {
    number: 'Article 03',
    title: 'React Hooks You Should Know',
    desc: 'A deep dive into the most useful React hooks — useState, useEffect, useRef, useContext — with real-world examples.',
    tags: ['React', 'Hooks', 'JavaScript'],
    accent: '#d4a843',
    date: 'May 2024',
  },
  {
    number: 'Article 04',
    title: 'Deploying React Apps with Vite',
    desc: 'Step-by-step guide to building and deploying a fast React application using Vite and modern hosting platforms.',
    tags: ['Vite', 'React', 'Deployment'],
    accent: '#58a6ff',
    date: 'Jul 2024',
  },
  {
    number: 'Article 05',
    title: 'Firebase Authentication in React',
    desc: 'Implementing secure user authentication in your React app using Firebase Auth — login, register, and protected routes.',
    tags: ['Firebase', 'React', 'Auth'],
    accent: '#39d0b8',
    date: 'Sep 2024',
  },
  {
    number: 'Article 06',
    title: 'State Management with Context API',
    desc: 'How to manage global state in React without Redux using the built-in Context API and useReducer hook.',
    tags: ['React', 'Context', 'State'],
    accent: '#d4a843',
    date: 'Nov 2024',
  },
  {
    number: 'Article 07',
    title: 'TypeScript for React Developers',
    desc: 'A practical introduction to TypeScript in React — typing props, state, hooks, and API responses for safer code.',
    tags: ['TypeScript', 'React', 'Tips'],
    accent: '#58a6ff',
    date: 'Jan 2025',
  },
  {
    number: 'Article 08',
    title: 'REST API Integration in React',
    desc: 'How to fetch, display, and handle errors from REST APIs in React using useEffect, axios, and custom hooks.',
    tags: ['REST API', 'React', 'Node.js'],
    accent: '#39d0b8',
    date: 'Mar 2025',
  },
];

const ArticlePage = () => {
  return (
    <div className="flex w-full flex-col gap-6">

      {/* Hero Section */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Articles</p>
          <h1 style={{ color: '#e6edf3' }} className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
            Thoughts, tutorials & developer insights
          </h1>
          <p style={{ color: '#8b949e' }} className="mt-4 max-w-lg text-sm leading-7 sm:text-base">
            I write about React.js, modern web development, and the tools and techniques
            I use day-to-day as a frontend developer. Everything here is practical and
            based on real experience.
          </p>
          <div className="mt-6">
            <Button to="/" variant="secondary">Back Home</Button>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d' }} className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6">
            <p className="eyebrow">All Articles</p>
            <h2 style={{ color: '#e6edf3' }} className="mt-2 text-2xl font-semibold">Latest posts</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {articles.map((article) => (
              <article key={article.number} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Thumbnail */}
                <div style={{
                  backgroundColor: '#0d1117',
                  borderRadius: '10px',
                  padding: '16px',
                  marginBottom: '16px',
                  border: `1px solid ${article.accent}22`,
                  minHeight: '100px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {['#ff5f57','#febc2e','#28c840'].map(c => (
                      <div key={c} style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: c }} />
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {[80, 60, 90, 40].map((w, i) => (
                      <div key={i} style={{
                        height: '5px', width: `${w}%`, borderRadius: '3px',
                        backgroundColor: i === 0 ? article.accent : `${article.accent}33`,
                      }} />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{
                      fontFamily: 'DM Mono, monospace', fontSize: '0.65rem',
                      color: article.accent, letterSpacing: '0.1em', textTransform: 'uppercase',
                    }}>{article.number}</span>
                    <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: '#484f58' }}>{article.date}</span>
                  </div>

                  <h3 style={{ color: '#e6edf3', fontWeight: 600, fontSize: '0.95rem', lineHeight: '1.4', marginBottom: '8px' }}>
                    {article.title}
                  </h3>
                  <p style={{ color: '#8b949e', fontSize: '0.8rem', lineHeight: '1.6', flex: 1 }}>
                    {article.desc}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
                    {article.tags.map((tag) => (
                      <span key={tag} className="badge" style={{
                        borderColor: `${article.accent}44`,
                        color: article.accent,
                        background: `${article.accent}11`,
                        fontSize: '0.65rem',
                        padding: '0.15rem 0.6rem',
                      }}>{tag}</span>
                    ))}
                  </div>

                  <div style={{ marginTop: '16px' }}>
                    <Button variant="primary">Read More</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default ArticlePage;
