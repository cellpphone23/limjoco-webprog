import Button from '../../components/Button.jsx';
import ArticleList from '../../components/ArticleList.jsx';
import articles from '../../assets/article-content.jsx';

const ArticleListPage = () => {
  return (
    <div className="flex w-full flex-col">
      <section
        className="px-4 py-12 sm:px-6 lg:px-12"
        style={{ backgroundColor: '#0d1117', borderBottom: '1px solid #30363d' }}
      >
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: '#58a6ff' }}>
          Articles by John Limjoco
        </p>
        <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl" style={{ color: '#e6edf3' }}>
          Thoughts on web development & design
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-7 sm:text-base" style={{ color: '#8b949e' }}>
          I write about React, JavaScript, CSS, and building things for the web. Practical guides from real project experience.
        </p>
        <div className="mt-6">
          <Button to="/">← Back Home</Button>
        </div>
      </section>

      <section
        className="px-4 py-10 sm:px-6 lg:px-12"
        style={{ backgroundColor: '#0d1117' }}
      >
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: '#58a6ff' }}>
            Featured Articles
          </p>
          <h2 className="mt-2 text-2xl font-semibold" style={{ color: '#e6edf3' }}>
            Latest posts
          </h2>
        </div>

        <ArticleList articles={articles} />
      </section>
    </div>
  );
}

export default ArticleListPage;