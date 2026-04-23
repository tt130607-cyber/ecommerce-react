export default function Header() {
  return (
    <header className="header">
      {/* ЛОГОТИП */}
      <div className="logo">
        <a href="/tv">TechStore</a>
      </div>

      {/* НАВИГАЦИЯ */}
      <nav className="nav">
        <button className="nav-btn active">TV</button>
        <button className="nav-btn">Phone</button>
        <button className="nav-btn">Laptop</button>
      </nav>

      {/* ИКОНКИ */}
      <div className="header-icons">
        <span className="icon">🛒</span>
        <span className="icon">👤</span>
      </div>
    </header>
  );
}