import { useState } from "react";
import "./Pedidos.css";

function Pedidos({
  carrito = [],
  agregarAlCarrito,
  disminuirCantidad,
  eliminarDelCarrito,
  vaciarCarrito,
}) {
  const [fechaEntrega, setFechaEntrega] = useState("");

  const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);

  const formatearFechaInput = (fecha) => {
    return fecha.toISOString().split("T")[0];
  };

  const obtenerFechaMinima = () => {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + 3);
    return formatearFechaInput(fecha);
  };

  const obtenerFechaMaxima = () => {
    const fecha = new Date();
    fecha.setMonth(fecha.getMonth() + 3);
    return formatearFechaInput(fecha);
  };

  const mensajeWhatsApp = () => {
    if (carrito.length === 0) {
      return encodeURIComponent(
        "Hola Alma Dulce ✨ Quisiera información sobre sus postres."
      );
    }

    let mensaje = "Hola Alma Dulce ✨ Quiero realizar el siguiente pedido:\n\n";

    carrito.forEach((item) => {
      mensaje += `• ${item.cantidad}x ${item.nombre}\n`;
    });

    mensaje += `\nFecha deseada de entrega: ${fechaEntrega}`;
    mensaje += "\n\nMuchas gracias 🍰";

    return encodeURIComponent(mensaje);
  };

  const telefono = "50688888888";
  const pedidoListo = carrito.length > 0 && fechaEntrega;

  return (
    <section className="pedidos-section" id="pedidos">
      <div className="pedidos-container">
        <span className="pedidos-label">Tu pedido</span>

        <h2>Carrito de antojos</h2>

        {carrito.length === 0 ? (
          <div className="pedidos-empty">
            <p>Todavía no agregaste ningún postre 🍓</p>
          </div>
        ) : (
          <>
            <div className="pedidos-list">
              {carrito.map((item) => (
                <div className="pedido-item" key={item.id}>
                  <div className="pedido-info">
                    <h3>{item.nombre}</h3>
                    <p>{item.precio}</p>
                  </div>

                  <div className="pedido-controls">
                    <button
                      type="button"
                      className="pedido-qty-btn"
                      onClick={() => disminuirCantidad(item.id)}
                      aria-label={`Disminuir cantidad de ${item.nombre}`}
                    >
                      -
                    </button>

                    <span className="pedido-cantidad">{item.cantidad}</span>

                    <button
                      type="button"
                      className="pedido-qty-btn"
                      onClick={() => agregarAlCarrito(item)}
                      aria-label={`Aumentar cantidad de ${item.nombre}`}
                    >
                      +
                    </button>

                    <button
                      type="button"
                      className="pedido-remove"
                      onClick={() => eliminarDelCarrito(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="pedidos-clear"
              onClick={vaciarCarrito}
            >
              Vaciar carrito
            </button>

            <div className="pedidos-calendar">
              <label htmlFor="fechaEntrega">
                ¿Para cuándo querés tu pedido?
              </label>

              <input
                id="fechaEntrega"
                type="date"
                value={fechaEntrega}
                min={obtenerFechaMinima()}
                max={obtenerFechaMaxima()}
                onChange={(e) => setFechaEntrega(e.target.value)}
              />

              <p>
                Los pedidos se solicitan con mínimo 3 días de anticipación y
                máximo 3 meses adelante.
              </p>
            </div>

            <div className="pedidos-summary">
              <span>Total de productos:</span>
              <strong>{totalItems}</strong>
            </div>

            {pedidoListo ? (
              <a
                className="pedidos-whatsapp"
                href={`https://wa.me/${telefono}?text=${mensajeWhatsApp()}`}
                target="_blank"
                rel="noreferrer"
              >
                Enviar pedido por WhatsApp
              </a>
            ) : (
              <button
                className="pedidos-whatsapp disabled"
                type="button"
                disabled
              >
                Seleccioná una fecha para continuar
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Pedidos;