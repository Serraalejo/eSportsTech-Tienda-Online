import React from 'react'

function Inicio() {
  const estilos = {
    container: {
      textAlign: "center",
      background: "radial-gradient(circle at center, #1a001f 0%, #0b0010 100%)",
      color: "#e0e0e0",
      minHeight: "100vh",
      padding: "3rem 2rem",
      fontFamily: "'Rajdhani', sans-serif",
    },
    titulo: {
      fontFamily: "'Orbitron', sans-serif",
      fontSize: "2.5rem",
      color: "#c77dff",
      textShadow: "0 0 15px #c77dff, 0 0 25px #7b2cbf",
      letterSpacing: "2px",
      marginBottom: "1rem",
    },
    linea: {
      width: "60%",
      margin: "1rem auto",
      border: "1px solid #c77dff",
      boxShadow: "0 0 10px #c77dff",
    },
    texto: {
      fontSize: "1.1rem",
      maxWidth: "800px",
      margin: "0 auto",
      lineHeight: "1.6",
      color: "#d9d9d9",
      backgroundColor: "rgba(255, 255, 255, 0.05)",
      padding: "1.5rem",
      borderRadius: "10px",
      boxShadow: "0 0 20px rgba(155, 50, 255, 0.2)",
    },
    imagenPrincipal: {
      width: "80%",
      maxWidth: "900px",
      borderRadius: "12px",
      boxShadow: "0 0 20px rgba(199, 125, 255, 0.3)",
      margin: "2rem auto",
    },
    imagenSecundaria: {
      borderRadius: "10px",
      minWidth: "250px",
      boxShadow: "0 0 15px rgba(199, 125, 255, 0.2)",
    },
    enlaceBoton: {
      background: "linear-gradient(90deg, #c77dff, #7b2cbf)",
      color: "white",
      padding: "0.8rem 1.5rem",
      borderRadius: "8px",
      textDecoration: "none",
      fontWeight: "bold",
      fontFamily: "'Orbitron', sans-serif",
      boxShadow: "0 0 10px #c77dff",
      transition: "all 0.3s ease",
    },
    enlaceBotonHover: {
      background: "linear-gradient(90deg, #7b2cbf, #c77dff)",
    },
    enlaceApp: {
      color: "#c77dff",
      margin: "0 1rem",
      textDecoration: "none",
      fontWeight: "bold",
      transition: "color 0.3s ease",
    },
    enlaceWiki: {
      color: "#c77dff",
      textDecoration: "underline",
      fontWeight: "bold",
      transition: "text-shadow 0.3s ease",
    },
  }

  return (
    <div style={estilos.container}>
      <section>
        <h1 style={estilos.titulo}>
          Componentes de alto rendimiento y asesoramiento experto
        </h1>
        <hr style={estilos.linea} />
        <p style={estilos.texto}>
          Bienvenido a <strong>eSportsTech</strong>, el destino ideal para equipos de <strong>ESPORTS</strong> 
          y periféricos de alto rendimiento. Aquí reunimos tanto a jugadores casuales como competitivos, 
          ofreciendo lo último en <strong>mouses de precisión</strong> y equipos diseñados para que alcances 
          tu máximo nivel de juego.
        </p>
      </section>

      <section>
        <img
          src="https://weezevent.com/wp-content/uploads/2018/10/15140712/compet_esport.jpg"
          alt="Competencia eSports"
          style={estilos.imagenPrincipal}
        />
      </section>

      <section style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}>
        <img
          src="https://streamhatchet.com/wp-content/uploads/2024/12/Esports-Trends-2024-1-1024x576.jpg"
          alt="Tendencias eSports"
          width="30%"
          style={estilos.imagenSecundaria}
        />
        <img
          src="https://esportsinsider.com/wp-content/uploads/2025/01/54112102191_515583da5c_k.jpg"
          alt="Competencia de videojuegos"
          width="30%"
          style={estilos.imagenSecundaria}
        />
      </section>

      <section style={{ marginTop: "2rem" }}>
        <a
          href="https://esportsworldcup.com/en"
          target="_blank"
          style={estilos.enlaceBoton}
          onMouseOver={(e) =>
            (e.target.style.background = estilos.enlaceBotonHover.background)
          }
          onMouseOut={(e) =>
            (e.target.style.background = estilos.enlaceBoton.background)
          }
        >
          [+] Más información
        </a>
      </section>

      <section style={{ marginTop: "3rem" }}>
        <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>Descargá nuestras apps:</p>
        <div style={{ marginBottom: "1rem" }}>
          <a
            href="https://play.google.com/store/apps/details?id=com.appxstudio.esportlogo&pcampaignid=web_share"
            target="_blank"
            style={estilos.enlaceApp}
          >
            Android
          </a>
          <a
            href="https://apps.apple.com/ar/app/gamer-logo-maker-esport-gaming/id1588282663"
            target="_blank"
            style={estilos.enlaceApp}
          >
            iOS
          </a>
        </div>

        <a
          href="https://es.wikipedia.org/wiki/Deportes_electr%C3%B3nicos"
          target="_blank"
          style={estilos.enlaceWiki}
        >
          ¿Qué son los eSports?
        </a>
      </section>
    </div>
  )
}

export default Inicio

