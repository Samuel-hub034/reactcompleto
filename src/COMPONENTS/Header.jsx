import "/src/CSS/header.css";
function Header() {
  return (
    <header className="header-style">
      <div className="header-logo-container">
        <img
          className="logo-image"
          src="https://www.creativefabrica.com/wp-content/uploads/2023/05/08/Video-Game-Controller-Logo-Graphics-69127373-1.png"
          alt=""
        />
        <span className="logo-text">Loja Virtual</span>
      </div>

      <nav className="nav-menu">
        <a href="#inicio" className="nav-link">
          {" "}
          Inicio
        </a>
        <a href="#sobre" className="nav-link">
          {" "}
          Sobre
        </a>
        <a href="#produtos" className="nav-link">
          {" "}
          Produtos
        </a>
        <a href="#contato" className="nav-link">
          {" "}
          Contato
        </a>
      </nav>
    </header>
  );
}

export default Header;
