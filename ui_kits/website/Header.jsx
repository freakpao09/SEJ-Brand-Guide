// SEJ UI Kit — Header
// Sticky top nav with logo left, category nav center, Subscribe CTA right.
// Matches the searchenginejournal.com structure: Latest / SEO / Paid Media / Content / Social / Digital / Resources.

const Header = ({ currentCategory, onNavigate }) => {
  const nav = ['Latest', 'SEO', 'Paid Media', 'Content', 'Social', 'Digital', 'Resources'];
  return (
    <header className="sej-header">
      <div className="sej-header__inner">
        <a className="sej-header__logo" href="#" onClick={(e) => { e.preventDefault(); onNavigate?.('Latest'); }}>
          <img src="../../assets/logos/secondary-black.png" alt="Search Engine Journal" />
        </a>
        <nav className="sej-header__nav">
          {nav.map(item => (
            <a
              key={item}
              href="#"
              className={`sej-header__navlink ${currentCategory === item ? 'is-active' : ''}`}
              onClick={(e) => { e.preventDefault(); onNavigate?.(item); }}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="sej-header__right">
          <button className="sej-header__search" aria-label="Search">
            <i data-lucide="search"></i>
          </button>
          <button className="sej-btn sej-btn--primary sej-btn--sm">Subscribe</button>
        </div>
      </div>
    </header>
  );
};

window.Header = Header;
