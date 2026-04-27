import { useEffect, useState } from "react";
import "./Hero.css";

import cheesecake from "../assets/hero/cheesecake.webp";
import brownies from "../assets/hero/brownies.webp";
import queque from "../assets/hero/queque.webp";

const slides = [
  {
    title: "Cheesecakes",
    text: "Cremosos, ya sea de Fresa Natural, Oreo o Dulce de leche.",
    image: cheesecake,
  },
  {
    title: "Queques de cumpleaños",
    text: "Para compartir en familia o en la oficina.",
    image: queque,
  },
  {
    title: "Brownies y y alfajores",
    text: "Pequeños bocados para alegrar cualquier día.",
    image: brownies,
  },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) =>
        prevSlide === slides.length - 1 ? 0 : prevSlide + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const slide = slides[currentSlide];

  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="hero-label">Repostería artesanal</span>

        <h1>{slide.title}</h1>

        <p>{slide.text}</p>

        <div className="hero-buttons">
          <a href="#catalogo" className="primary-button">
            Ver catálogo
          </a>

          <a href="#quiz" className="secondary-button">
            Encontrá tu antojo
          </a>
        </div>
      </div>

      <div className="hero-carousel">
        <div className="hero-glow"></div>

        <img src={slide.image} alt={slide.title} className="hero-image" />

        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={index === currentSlide ? "dot active" : "dot"}
              onClick={() => goToSlide(index)}
              aria-label={`Ir al slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;