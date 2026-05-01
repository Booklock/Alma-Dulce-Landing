import { useState } from "react";
import "./Catalogo.css";
import { productos } from "../data/productos";

function Catalogo({ agregarAlCarrito }) {
  const categorias = ["Todos", ...new Set(productos.map((p) => p.categoria))];

  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [inicio, setInicio] = useState(0);

  const productosFiltrados =
    categoriaActiva === "Todos"
      ? productos
      : productos.filter((producto) => producto.categoria === categoriaActiva);

  const productosVisibles = productosFiltrados.slice(inicio, inicio + 4);

  const cambiarCategoria = (categoria) => {
    setCategoriaActiva(categoria);
    setInicio(0);
  };

  const siguiente = () => {
    if (inicio + 4 < productosFiltrados.length) {
      setInicio(inicio + 1);
    }
  };

  const anterior = () => {
    if (inicio > 0) {
      setInicio(inicio - 1);
    }
  };

  return (
    <section className="catalogo-section" id="catalogo">
      <div className="catalogo-container">
        <span className="catalogo-label">Catálogo</span>

        <h2>Nuestros antojos</h2>

        <p className="catalogo-intro">
          Elegí tu favorito o dejá que el quiz te recomiende el postre perfecto.
        </p>

        <div className="catalogo-actions">
          <div className="catalogo-filtros">
            {categorias.map((categoria) => (
              <button
                key={categoria}
                type="button"
                className={
                  categoriaActiva === categoria
                    ? "catalogo-filtro active"
                    : "catalogo-filtro"
                }
                onClick={() => cambiarCategoria(categoria)}
              >
                {categoria}
              </button>
            ))}
          </div>

          <a
            className="catalogo-pdf"
            href="/menu-alma-dulce.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Ver menú PDF
          </a>
        </div>

        <div className="catalogo-carousel">
          <button
            className="catalogo-arrow"
            type="button"
            onClick={anterior}
            disabled={inicio === 0}
          >
            ‹
          </button>

          <div className="catalogo-grid">
            {productosVisibles.map((producto) => (
              <article className="producto-card" key={producto.id}>
                <div className="producto-img-wrapper">
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="producto-img"
                  />
                </div>

                <div className="producto-info">
                  <span className="producto-categoria">
                    {producto.categoria}
                  </span>

                  <h3>{producto.nombre}</h3>

                  <p>{producto.descripcion}</p>

                  <div className="producto-footer">
                    <span className="producto-precio">{producto.precio}</span>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={() => agregarAlCarrito?.(producto)}
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            className="catalogo-arrow"
            type="button"
            onClick={siguiente}
            disabled={inicio + 4 >= productosFiltrados.length}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default Catalogo;