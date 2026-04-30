import { useState } from "react";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import QuizAntojo from "./components/QuizAntojo.jsx";
import Catalogo from "./components/Catalogo.jsx";
import Pedidos from "./components/Pedidos.jsx";
import Promociones from "./components/Promociones.jsx";
import Contacto from "./components/Contacto.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    const productoExiste = carrito.find((item) => item.id === producto.id);

    if (productoExiste) {
      const carritoActualizado = carrito.map((item) =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      );

      setCarrito(carritoActualizado);
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  return (
    <>
      <Navbar carrito={carrito} />

      <main>
        <Hero />
        <QuizAntojo agregarAlCarrito={agregarAlCarrito} />
        <Catalogo agregarAlCarrito={agregarAlCarrito} />
        <Pedidos />
        <Promociones />
        <Contacto />
      </main>

      <Footer />
    </>
  );
}

export default App;