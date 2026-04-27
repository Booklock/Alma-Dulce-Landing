import "./Navbar.css";
import logo from "../assets/alma-dulce-logo.webp";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left"></div>
        <div className="navbar-brand">
          <img src={logo} alt="Alma Dulce Logo" className="navbar-logo-img" /> 
        </div>

      <nav className="navbar-links">
        <a href="#inicio">Inicio</a>
        <a href="#quiz">Antojo ideal</a>
        <a href="#catalogo">Catálogo</a>
        <a href="#pedidos">Pedidos</a>
        <a href="#promociones">Promociones</a>
        <a href="#contacto">Contacto</a>
      </nav>

      <a className="navbar-button" href="#contacto">
        Hacer pedido
      </a>
    </header>
  );
}

export default Navbar;