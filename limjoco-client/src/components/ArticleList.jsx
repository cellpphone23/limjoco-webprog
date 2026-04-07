import { Link } from 'react-router-dom';
import Button from './Button';

const ArticleList = ({ articles }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {articles.map((article, index) => (
        <article
          key={article.name}
          className="rounded-3xl p-4 flex flex-col"
          style={{ border: '1px solid #30363d', backgroundColor: '#161b22' }}
        >
          <div className="w-full rounded-[1.25rem] overflow-hidden mb-4" style={{ aspectRatio: '4/3' }}>
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.85)' }}
            />
          </div>
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.24em]"
            style={{ color: '#58a6ff' }}
          >
            Article {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-2 text-lg font-semibold" style={{ color: '#e6edf3' }}>
            {article.title}
          </h3>
          <p className="mt-3 text-sm leading-6 flex-1" style={{ color: '#8b949e' }}>
            {article.content[0].substring(0, 120)}...
          </p>
          <Link to={`/articles/${article.name}`} className="mt-4">
            <Button>Read More</Button>
          </Link>
        </article>
      ))}
    </div>
  );
};

export default ArticleList;