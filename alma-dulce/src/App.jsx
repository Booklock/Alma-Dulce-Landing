import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import QuizAntojo from "./components/QuizAntojo.jsx";
import Catalogo from "./components/Catalogo.jsx";
import Pedidos from "./components/Pedidos.jsx";
import Contacto from "./components/Contacto.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    const productoExiste = carrito.find((item) => item.id === producto.id);

    if (productoExiste) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const disminuirCantidad = (productoId) => {
    setCarrito(
      carrito
        .map((item) =>
          item.id === productoId
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (productoId) => {
    setCarrito(carrito.filter((item) => item.id !== productoId));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  return (
    <>
      <Navbar carrito={carrito} />

      <main>
        <Hero />

        <QuizAntojo agregarAlCarrito={agregarAlCarrito} />

        <Catalogo agregarAlCarrito={agregarAlCarrito} />

        <Pedidos
          carrito={carrito}
          agregarAlCarrito={agregarAlCarrito}
          disminuirCantidad={disminuirCantidad}
          eliminarDelCarrito={eliminarDelCarrito}
          vaciarCarrito={vaciarCarrito}
        />

        <Contacto />
      </main>

      <Footer />
    </>
  );
}

export default App;