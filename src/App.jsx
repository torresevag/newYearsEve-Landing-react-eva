import { useState, useEffect } from 'react';
import './App.css';
import ReactDOM from 'react-dom';

function App() {
  const [count, setCount] = useState(0);
  const [comment, setComment] = useState('');
  const [comentList, setComentList] = useState([]);
  const [tiempo, setTiempo] = useState(50 * 24 * 60 * 60 * 1000);

  useEffect(() => {
    setTimeout(() => {
      setTiempo(tiempo - 1000);
    }, 1000);
  }, [tiempo]);

  const getTime = (milisegundos) => {
    let totalSegundos = parseInt(Math.floor(milisegundos / 1000));
    let totalMinutos = parseInt(Math.floor(totalSegundos / 60));
    let totalHoras = parseInt(Math.floor(totalMinutos / 60));
    let totalDias = parseInt(Math.floor(totalHoras / 24));

    let segundos = parseInt(totalSegundos % 60);
    let minutos = parseInt(totalMinutos % 60);
    let horas = parseInt(totalHoras % 24);

    return `${totalDias}D : ${horas}H : ${minutos}M : ${segundos}S`;
  };

  const comentado = (comentario) => {
    comentario.preventDefault();
    setComentList([...comentList, comment]);
    setComment('');
  };

  return (
    <>
      <div>
        <header>
          <h1 className="title">New Year's eve!</h1>
        </header>

        <article className="timer-container">
          <h2 className="timer">{getTime(tiempo)}</h2>
        </article>

        <div className="comentarios-container">
          <h3 className="your-wishes">Your best wishes for a new year 🎉:</h3>

          {comentList.map((comentario, index) => (
            <div key={index} className="comentario-item">
              <p className="comentarios">⭐️ {comentario}</p>
            </div>
          ))}

          <form>
            <textarea
              className="textarea"
              type="text"
              placeholder="Coment your wishes for the new year..."
              value={comment}
              onChange={(comentario) => setComment(comentario.target.value)}
            >
              ;
            </textarea>
            <br />
            <button onClick={comentado} className="btn" type="submit">
              Comment
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
