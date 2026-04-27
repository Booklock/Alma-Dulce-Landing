import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import QuizAntojo from "./components/QuizAntojo.jsx";
import Catalogo from "./components/Catalogo.jsx";
import Pedidos from "./components/Pedidos.jsx";
import Promociones from "./components/Promociones.jsx";
import Contacto from "./components/Contacto.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QuizAntojo />
        <Catalogo />
        <Pedidos />
        <Promociones />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}

export default App;