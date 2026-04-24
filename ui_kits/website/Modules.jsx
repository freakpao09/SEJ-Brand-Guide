// SEJ UI Kit — WebinarCard + NewsletterCTA + ArticleView
// Sidebar/inline marketing blocks and the single-article reader.

const WebinarCard = ({ webinar }) => (
  <a href="#" className="sej-webinar">
    <div className="sej-webinar__date">
      <span className="sej-webinar__month">{webinar.month}</span>
      <span className="sej-webinar__day">{webinar.day}</span>
    </div>
    <div className="sej-webinar__body">
      <div className="sej-webinar__tag">Webinar</div>
      <h4 className="sej-webinar__title">{webinar.title}</h4>
      <div className="sej-webinar__presenter">
        Presented by <strong>{webinar.presenter}</strong>
      </div>
    </div>
    <span className="sej-webinar__cta">Register →</span>
  </a>
);

const NewsletterCTA = ({ compact = false }) => {
  const [email, setEmail] = React.useState('');
  const [done, setDone] = React.useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (email.includes('@')) setDone(true);
  };
  return (
    <div className={`sej-nl ${compact ? 'sej-nl--compact' : ''}`}>
      <div className="sej-nl__eye">SEM & SEO News, Insights & How-tos</div>
      <h3 className="sej-nl__title">Join 75,000+ digital leaders</h3>
      {!compact && <p className="sej-nl__dek">Get your daily recap of the latest search news, advice, and trends.</p>}
      {done ? (
        <div className="sej-nl__done">You're in. Check your inbox tomorrow morning.</div>
      ) : (
        <form className="sej-nl__form" onSubmit={submit}>
          <input
            type="email"
            placeholder="Enter your work email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <button type="submit">Subscribe</button>
        </form>
      )}
      <div className="sej-nl__fine">
        By subscribing you agree to the <a href="#">privacy policy</a> of Search Engine Journal.
      </div>
    </div>
  );
};

const ArticleView = ({ article, onBack }) => (
  <article className="sej-article">
    <button className="sej-article__back" onClick={onBack}>← Back to {article.categories[0]}</button>
    <CategoryTags tags={article.categories} asLinks />
    <h1 className="sej-article__title">{article.title}</h1>
    <p className="sej-article__dek">{article.dek}</p>
    <div className="sej-article__meta">
      <Byline author={article.author} readTime={article.readTime} reads={article.reads} date={article.date} />
    </div>
    <div className="sej-article__hero" style={{ background: article.imageBg }} />
    <div className="sej-article__body">
      <p>
        {article.body?.[0] || `In a fast-moving industry, the question isn't whether AI reshapes search — it's how quickly your team can adapt. Teams that treat AI search as an extension of their existing expertise, rather than a replacement, are seeing the biggest gains right now.`}
      </p>
      <p>
        {article.body?.[1] || `Three patterns stand out across the 68 million crawler visits we reviewed: structured content wins, concise topical depth beats sprawling guides, and citations follow entities, not keywords.`}
      </p>
      <div className="sej-pullquote">
        Your SEO expertise isn't a relic — it's the exact foundation that works in AI search.
      </div>
      <h2>What this means for your team</h2>
      <p>
        The playbook hasn't changed, but the distribution layer has. Your fundamentals — intent, structure, authority — still matter. What's new is that you have to make them legible to machines as well as humans.
      </p>
    </div>
  </article>
);

Object.assign(window, { WebinarCard, NewsletterCTA, ArticleView });
