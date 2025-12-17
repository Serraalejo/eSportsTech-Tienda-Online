import React from 'react'
import { Link } from 'react-router-dom'

function Servicios() {
  const estilos = {
    container: {
      textAlign: 'center',
      background: 'radial-gradient(circle at center, #1a001f 0%, #0b0010 100%)',
      color: '#e0e0e0',
      minHeight: '100vh',
      padding: '3rem 2rem',
      fontFamily: "'Rajdhani', sans-serif",
    },
    titulo: {
      fontFamily: "'Orbitron', sans-serif",
      fontSize: '2.5rem',
      color: '#c77dff',
      textShadow: '0 0 15px #c77dff, 0 0 25px #7b2cbf',
      letterSpacing: '2px',
      marginBottom: '1rem',
    },
    linea: {
      width: '60%',
      margin: '1rem auto',
      border: '1px solid #c77dff',
      boxShadow: '0 0 10px #c77dff',
    },
    intro: {
      fontSize: '1.2rem',
      color: '#fff',
      marginBottom: '2rem',
      textShadow: '0 0 10px #9d4edd',
    },
    texto: {
      fontSize: '1.1rem',
      lineHeight: '1.7',
      color: '#d9d9d9',
      width: '70%',
      margin: '0 auto 2rem',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      padding: '1.5rem',
      borderRadius: '10px',
      boxShadow: '0 0 20px rgba(155, 50, 255, 0.2)',
    },
    marca: {
      color: '#c77dff',
      fontWeight: '700',
    },
    boton: {
      background: 'linear-gradient(90deg, #c77dff, #7b2cbf)',
      color: '#fff',
      border: 'none',
      padding: '0.8rem 2rem',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontFamily: "'Orbitron', sans-serif",
    },
  }

  return (
    <div style={estilos.container}>
      <h1 style={estilos.titulo}>⚡ Servicios eSportsTech ⚡</h1>
      <hr style={estilos.linea} />

      <p style={estilos.intro}>
        <strong>
          Encontrá consejos, inspiración y todo lo que necesitás saber para optimizar tu experiencia gamer.
        </strong>
      </p>

      <p style={estilos.texto}>
        En <span style={estilos.marca}>eSportsTech</span>, somos especialistas en <strong>ESPORTS</strong>,
        dedicados a brindarte las herramientas necesarias para destacar en los videojuegos competitivos.
        <br />
        <br />
        🖱️ <strong>Mouses profesionales</strong> con precisión extrema. <br />
        🌈 <strong>Accesorios RGB personalizables</strong> para tu setup. <br />
        🖼️ <strong>Mousepads premium</strong> con distintos tipos de textura. <br />
        <br />
        Combiná diseño, funcionalidad y estilo para alcanzar tu máximo nivel de juego.
      </p>

      <Link to="/">
        <button
          style={estilos.boton}
          onMouseOver={(e) =>
            (e.target.style.background = 'linear-gradient(90deg, #7b2cbf, #c77dff)')
          }
          onMouseOut={(e) =>
            (e.target.style.background = 'linear-gradient(90deg, #c77dff, #7b2cbf)')
          }
        >
          Volver al Inicio
        </button>
      </Link>
    </div>
  )
}

export default Servicios

