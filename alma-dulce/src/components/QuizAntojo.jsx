import { useState } from "react";
import "./QuizAntojo.css";
import { preguntas } from "../data/preguntas";
import { productos } from "../data/productos";

function QuizAntojo({ agregarAlCarrito }) {
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState([]);
  const [resultados, setResultados] = useState([]);

  const calcularResultado = (respuestasFinales) => {
    setRespuestas(respuestasFinales);

    const productosConPuntaje = productos.map((producto) => {
      let puntaje = 0;

      respuestasFinales.forEach((tag) => {
        if (producto.quizTags?.includes(tag)) {
          puntaje++;
        }
      });

      return {
        ...producto,
        puntaje,
      };
    });

    const topResultados = [...productosConPuntaje]
      .sort((a, b) => b.puntaje - a.puntaje)
      .slice(0, 2);

    setResultados(topResultados);
  };

  const responder = (tag) => {
    const nuevasRespuestas = [...respuestas, tag];
    const esUltimaPregunta = preguntaActual === preguntas.length - 1;

    if (esUltimaPregunta) {
      calcularResultado(nuevasRespuestas);
      return;
    }

    setRespuestas(nuevasRespuestas);
    setPreguntaActual((prev) => prev + 1);
  };

  const reiniciarQuiz = () => {
    setPreguntaActual(0);
    setRespuestas([]);
    setResultados([]);
  };

  const pregunta = preguntas[preguntaActual];

  return (
    <section className="quiz-section" id="quiz">
      <div className="quiz-container">
        <span className="quiz-label">Quiz de antojos</span>

        {resultados.length === 0 ? (
          <>
            <h2>Encontrá tu postre ideal</h2>

            <p className="quiz-intro">
              Respondé unas preguntas rápidas y te recomendamos los antojos que
              mejor combinan con lo que querés hoy.
            </p>

            <div className="quiz-card">
              <div className="quiz-progress">
                Pregunta {preguntaActual + 1} de {preguntas.length}
              </div>

              <h3>{pregunta?.pregunta}</h3>

              <div className="quiz-options">
                {pregunta?.opciones?.map((opcion) => (
                  <button
                    key={opcion.tag}
                    className="quiz-option"
                    onClick={() => responder(opcion.tag)}
                  >
                    {opcion.texto}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="quiz-result-card">
            <span className="quiz-result-label">Tus antojos ideales son...</span>

            <h2>Top 2 recomendaciones</h2>

            <div className="quiz-results-grid">
              {resultados.map((producto, index) => (
                <div className="quiz-product-card" key={producto.id}>
                  <span className="quiz-ranking">#{index + 1}</span>

                  <h3>{producto.nombre}</h3>

                  <p>{producto.descripcion}</p>

                  <span className="quiz-price">{producto.precio}</span>

                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => agregarAlCarrito?.(producto)}
                  >
                    Agregar al carrito
                  </button>
                </div>
              ))}
            </div>

            <button
              className="quiz-restart"
              type="button"
              onClick={reiniciarQuiz}
            >
              Volver a intentar
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default QuizAntojo;