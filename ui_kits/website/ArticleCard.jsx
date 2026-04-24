// SEJ UI Kit — ArticleCard
// Canonical SEJ editorial card: 16:9 hero image, category tags, Inter-bold headline,
// serif dek, byline row with avatar + meta. Hairline border, gentle shadow on hover.
// Variants: 'default' (boxed), 'list' (horizontal), 'feature' (bigger headline).

const ArticleCard = ({ article, variant = 'default', onOpen }) => {
  const { categories, title, dek, author, readTime, reads, date, imageBg } = article;

  if (variant === 'list') {
    return (
      <a href="#" className="sej-card sej-card--list" onClick={(e) => { e.preventDefault(); onOpen?.(article); }}>
        <div className="sej-card__img sej-card__img--list" style={{ background: imageBg }} />
        <div className="sej-card__body">
          <CategoryTags tags={categories} />
          <h3 className="sej-card__title">{title}</h3>
          {dek && <p className="sej-card__dek">{dek}</p>}
          <Byline author={author} readTime={readTime} reads={reads} date={date} />
        </div>
      </a>
    );
  }

  return (
    <a href="#" className={`sej-card sej-card--${variant}`} onClick={(e) => { e.preventDefault(); onOpen?.(article); }}>
      <div className="sej-card__img" style={{ background: imageBg }} />
      <div className="sej-card__body">
        <CategoryTags tags={categories} />
        <h3 className={`sej-card__title ${variant === 'feature' ? 'sej-card__title--feature' : ''}`}>{title}</h3>
        {dek && <p className="sej-card__dek">{dek}</p>}
        <Byline author={author} readTime={readTime} reads={reads} date={date} />
      </div>
    </a>
  );
};

window.ArticleCard = ArticleCard;
