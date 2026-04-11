import { useParams } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import articles from '../../assets/article-content.jsx';

function ArticlePage() {
  const { name } = useParams();
  const article = articles.find(article => article.name === name);

  if (!article) {
    return (
      <div className="flex w-full flex-col" style={{ backgroundColor: '#0d1117', minHeight: '60vh' }}>
        <section className="px-4 py-12 sm:px-6 lg:px-12" style={{ borderBottom: '1px solid #30363d' }}>
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold" style={{ color: '#e6edf3' }}>Article not found</h1>
            <Button to="/articles" className="mt-6">← Back to Articles</Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col" style={{ backgroundColor: '#0d1117' }}>

      {/* Hero image */}
      <div className="w-full" style={{ height: '320px', overflow: 'hidden' }}>
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.5)' }}
        />
      </div>

      {/* Header */}
      <section className="px-4 py-8 sm:px-6 lg:px-12" style={{ borderBottom: '1px solid #30363d' }}>
        <div className="mx-auto max-w-3xl">
          <Button to="/articles">← Back to Articles</Button>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: '#58a6ff' }}>
            Article
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl" style={{ color: '#e6edf3' }}>
            {article.title}
          </h1>
          <p className="mt-2 text-sm" style={{ color: '#8b949e' }}>
            By John Limjoco · {article.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 py-10 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="space-y-6">
            {article.content.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-8 whitespace-pre-wrap"
                style={{ color: index === 0 ? '#c9d1d9' : '#8b949e' }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-6" style={{ borderTop: '1px solid #30363d' }}>
            <Button to="/articles">← Back to Articles</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArticlePage;