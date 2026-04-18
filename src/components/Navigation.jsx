export default function Navigation({ navigation }) {
  return (
    <header className="site-nav">
      <a className="site-nav__brand" href="#home">
        {navigation.logo.src}
      </a>
      <nav className="site-nav__links">
        {navigation.links.map((link) => (
          <a key={link} href="#">
            {link}
          </a>
        ))}
      </nav>
      <a className="site-nav__cta" href={navigation.cta.url}>
        {navigation.cta.label}
      </a>
    </header>
  );
}
