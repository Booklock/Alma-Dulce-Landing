import "./Navbar.css";
import logo from "../assets/alma-dulce-logo.webp";

function Navbar({ carrito = [] }) {
  const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);

  return (
    <header className="navbar">
      <div className="navbar-left">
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
      </div>

      <div className="navbar-actions">
        <a className="navbar-cart" href="#pedidos">
          🛒
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </a>

        <a className="navbar-button" href="#contacto">
          Hacer pedido
        </a>
      </div>
    </header>
  );
}

export default Navbar;