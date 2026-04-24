// SEJ UI Kit — Eyebrow + Tag + Byline atoms
// Small reusable editorial primitives.

const Eyebrow = ({ children, className = '' }) => (
  <span className={`sej-eyebrow ${className}`}>{children}</span>
);

// `asLinks` defaults to false so tags are safe inside an <a> ancestor (card).
// Pass asLinks for standalone usage (category headers, article view).
const CategoryTags = ({ tags = [], asLinks = false }) => {
  const Tag = asLinks ? 'a' : 'span';
  const linkProps = asLinks ? { href: '#' } : {};
  const stop = (e) => e.stopPropagation();
  return (
    <div className="sej-cat-row">
      {tags.map((t, i) => (
        <React.Fragment key={t}>
          {i > 0 && <span className="sej-cat-dot">·</span>}
          <Tag className="sej-cat-tag" onClick={stop} {...linkProps}>{t}</Tag>
        </React.Fragment>
      ))}
    </div>
  );
};

// Author avatar is a solid-color circle; real product has 65x65 photos.
// We simulate with initials + a deterministic bg from the name.
const AuthorAvatar = ({ name, size = 32 }) => {
  const initials = name.split(' ').map(n => n[0]).slice(0, 2).join('');
  const colors = ['#11342b', '#229850', '#0b1612', '#5ec82a', '#252525'];
  const seed = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const bg = colors[seed % colors.length];
  return (
    <div
      className="sej-avatar"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.38 }}
    >
      {initials}
    </div>
  );
};

const Byline = ({ author, readTime, reads, date }) => (
  <div className="sej-byline">
    <AuthorAvatar name={author} size={32} />
    <div>
      <div className="sej-byline__name">By {author}</div>
      <div className="sej-byline__meta">
        {readTime && <span>{readTime} min read</span>}
        {reads && <><span className="sej-byline__sep">·</span><span>{reads} Reads</span></>}
        {date && <><span className="sej-byline__sep">·</span><span>{date}</span></>}
      </div>
    </div>
  </div>
);

Object.assign(window, { Eyebrow, CategoryTags, AuthorAvatar, Byline });
