// SEJ UI Kit — Footer
const Footer = () => {
  const sections = [
    { title: 'Sections', links: ['News', 'SEO', 'Paid Media', 'Content', 'Social Media', 'Digital Experience', 'WordPress'] },
    { title: 'Topics', links: ['Link Building', 'Local Search', 'Enterprise SEO', 'PPC', 'Analytics Data', 'Reddit'] },
    { title: 'Resources', links: ['Webinars', 'Rundowns', 'Library', 'Ebooks', 'SEJ Show', 'Algorithm Updates'] },
    { title: 'Company', links: ['Subscribe', 'About', 'Contact', 'Careers', 'Privacy Policy'] }
  ];
  return (
    <footer className="sej-footer">
      <div className="sej-footer__inner">
        <div className="sej-footer__brand">
          <img src="../../assets/logos/secondary-white.png" alt="SEJ" />
          <p>
            In a world ruled by algorithms, SEJ brings timely, relevant information for SEOs, marketers, and
            entrepreneurs to optimize and grow their businesses — and careers.
          </p>
        </div>
        <div className="sej-footer__cols">
          {sections.map(s => (
            <div key={s.title} className="sej-footer__col">
              <h5>{s.title}</h5>
              <ul>{s.links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="sej-footer__legal">
        Copyright © 2026 <a href="#">Search Engine Journal</a>. Published by Alpha Brand Media.
      </div>
    </footer>
  );
};
window.Footer = Footer;
