import React, { useEffect, useState, useMemo } from "react";

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Cargar el script del video de forma optimizada
    const script = document.createElement("script");
    script.src =
      "https://scripts.converteai.net/4119275a-6ad6-447a-8fd0-9a572ae17961/players/68ae017819546f43f58182d4/v4/player.js";
    script.async = true;
    script.defer = true; // Mejora la carga
    document.head.appendChild(script);

    // Trigger loading animation con requestAnimationFrame para mejor rendimiento
    requestAnimationFrame(() => setIsLoaded(true));

    return () => {
      const existingScript = document.querySelector(
        `script[src="${script.src}"]`
      );
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  // Memoizar estilos para evitar re-renderizados innecesarios
  const styles = useMemo(
    () => ({
      container: {
        minHeight: "100vh", // Cambio de height fijo a minHeight
        position: "relative",
        overflow: "auto", // Permitir scroll si es necesario
        fontFamily: "system-ui, -apple-system, sans-serif",
        margin: 0,
        padding: 0,
        willChange: "transform",
        display: "flex",
        flexDirection: "column",
      },
      backgroundGradient: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background:
          "linear-gradient(135deg, #9333ea 0%, #7c3aed 25%, #6d28d9 50%, #5b21b6 75%, #4c1d95 100%)",
        willChange: "transform", // Usa GPU para animaciones
      },
      header: {
        position: "relative",
        textAlign: "center",
        padding: "4px 0",
        background: "rgba(139, 92, 246, 0.9)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 4px 32px rgba(139, 92, 246, 0.3)",
        transform: isLoaded
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, -100%, 0)",
        opacity: isLoaded ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        willChange: "transform, opacity",
        flex: "none",
      },
      headerText: {
        color: "white",
        fontWeight: "600",
        fontSize: "clamp(10px, 2vw, 13px)",
        letterSpacing: "0.3px",
        textShadow: "0 2px 4px rgba(0,0,0,0.3)",
        margin: 0,
      },
      mainSection: {
        position: "relative",
        margin: "2px 4px", // Margen superior más pequeño
        padding: "4px", // Padding más pequeño
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: window.innerWidth <= 768 ? "blur(5px)" : "blur(20px)",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.2)",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        transform: isLoaded
          ? "translate3d(0, 0, 0) scale(1)"
          : "translate3d(0, 40px, 0) scale(0.95)",
        opacity: isLoaded ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s",
        willChange: "transform, opacity",
        display: "flex",
        flexDirection: "column",
        overflow: "visible",
      },
      title: {
        textAlign: "center",
        fontWeight: "900",
        fontSize: "clamp(13px, 2.5vw, 24px)", // Reducido aún más
        lineHeight: "0.9", // Más compacto
        marginBottom: "2px", // Margen mínimo
        background: "linear-gradient(135deg, #1f2937 0%, #374151 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        transform: isLoaded
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, 20px, 0)",
        opacity: isLoaded ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.4s",
        willChange: "transform, opacity",
      },
      titleHighlight: {
        background: "linear-gradient(135deg, #a855f7, #d946ef, #ec4899)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      },
      subtitle: {
        textAlign: "center",
        color: "#6b7280",
        fontSize: "clamp(9px, 1.6vw, 13px)", // Más pequeño
        fontWeight: "500",
        marginBottom: "2px", // Margen mínimo
        letterSpacing: "0.025em",
        transform: isLoaded
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, 20px, 0)",
        opacity: isLoaded ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.6s",
        willChange: "transform, opacity",
      },
      videoContainer: {
        display: "flex",
        justifyContent: "center",
        marginBottom: "4px",
        flex: "0 0 auto", // No crece ni se encoge, mantiene tamaño natural
        alignItems: "center",
        transform: isLoaded
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, 40px, 0)",
        opacity: isLoaded ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.8s",
        willChange: "transform, opacity",
      },
      videoWrapper: {
        position: "relative",
        maxWidth: "300px", // Reducido de 420px
        width: "75vw", // Reducido de 90vw
      },
      videoFrame: {
        position: "relative",
        background: "linear-gradient(135deg, #111827, #000000)",
        borderRadius: "16px",
        padding: "4px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        cursor: "pointer",
        willChange: "transform",
      },
      video: {
        display: "block",
        margin: "0 auto",
        width: "100%",
        maxWidth: "300px", // Reducido de 400px para coincidir con wrapper
        borderRadius: "12px",
        overflow: "hidden",
      },
      cta: {
        textAlign: "center",
        padding: "8px 16px", // Agregado padding
        margin: "4px 8px", // Agregado margin
        background: "rgba(255, 255, 255, 0.9)", // Fondo blanco
        borderRadius: "12px", // Bordes redondeados
        border: "1px solid rgba(255,255,255,0.3)",
        backdropFilter: "blur(10px)",
        transform: isLoaded
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, 20px, 0)",
        opacity: isLoaded ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 1s",
        willChange: "transform, opacity",
      },
      ctaText: {
        fontWeight: "700",
        fontSize: "clamp(12px, 2.2vw, 18px)",
        background: "linear-gradient(135deg, #1f2937, #4f46e5, #7c3aed)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        position: "relative",
        display: "inline-block",
      },
      footer: {
        position: "relative",
        textAlign: "center",
        padding: "3px 0",
        marginTop: "0",
        background: "rgba(139, 92, 246, 0.9)",
        backdropFilter: "blur(10px)",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        transform: isLoaded
          ? "translate3d(0, 0, 0)"
          : "translate3d(0, 100%, 0)",
        opacity: isLoaded ? 1 : 0,
        transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 1.2s",
        willChange: "transform, opacity",
        flex: "none",
      },
      footerText: {
        color: "white",
        fontSize: "12px",
        fontWeight: "500",
        opacity: 0.9,
        margin: 0,
      },
    }),
    [isLoaded]
  );

  // CSS optimizado para mejor rendimiento
  const keyframes = useMemo(
    () => `
    @keyframes float {
      0%, 100% { 
        transform: translate3d(0, 0, 0) rotate(0deg); 
      }
      50% { 
        transform: translate3d(0, -20px, 0) rotate(5deg); 
      }
    }
    @keyframes floatSlow {
      0%, 100% { 
        transform: translate3d(0, 0, 0) rotate(-10deg); 
        opacity: 0.03; 
      }
      50% { 
        transform: translate3d(0, -30px, 0) rotate(10deg); 
        opacity: 0.08; 
      }
    }
  `,
    []
  );

  // Reducir partículas para mejor rendimiento
  const particles = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => ({
        // Reducido de 20 a 8
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2,
      })),
    []
  );

  // Reducir símbolos $ para mejor rendimiento
  const dollarSigns = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        // Reducido de 12 a 6
        id: i,
        left: 5 + (i % 3) * 30,
        top: 20 + Math.floor(i / 3) * 40,
        rotation: -20 + (i % 3) * 20,
        delay: i * 0.8,
        duration: 8 + (i % 3) * 2,
      })),
    []
  );

  return (
    <div style={styles.container}>
      <style>{keyframes}</style>

      {/* Background optimizado */}
      <div style={styles.backgroundGradient} />

      {/* Partículas optimizadas */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          style={{
            position: "fixed",
            width: "6px",
            height: "6px",
            background: "white",
            borderRadius: "50%",
            opacity: 0.2,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            animation: `float ${particle.duration}s ease-in-out infinite ${particle.delay}s`,
            pointerEvents: "none",
            willChange: "transform",
          }}
        />
      ))}

      {/* Header */}
      <div style={styles.header}>
        <p style={styles.headerText}>Nueva Brecha NO EXPLORADA! este 2025</p>
      </div>

      {/* Main Content */}
      <div style={styles.mainSection}>
        {/* Title */}
        <h1 style={styles.title}>
          ESTE ES EL SECRETO SUCIO QUE UTILIZAN EL 1% DE
          <br />
          RICOS PARA GANAR MÍNIMO $1000USD SEMANALES{" "}
          <span style={styles.titleHighlight}>
            CON
            <br />
            MODELOS +18 CREADAS POR IA
          </span>
        </h1>

        {/* Subtitle */}
        <p style={styles.subtitle}>
          Sin grabarte, sin hablar, todo en automático
        </p>

        {/* Video Container */}
        <div style={styles.videoContainer}>
          <div style={styles.videoWrapper}>
            <div
              style={styles.videoFrame}
              onMouseEnter={(e) => (e.target.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
            >
              <vturb-smartplayer
                id="vid-68ae017819546f43f58182d4"
                style={styles.video}
              />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div style={styles.cta}>
          <div style={styles.ctaText}>
            ¡Copia y Pega mi estrategia validada!
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <p style={styles.footerText}>
          Todos los derechos reservados platinummarketing
        </p>
      </div>

      {/* Símbolos $ optimizados */}
      {dollarSigns.map((dollar) => (
        <div
          key={dollar.id}
          style={{
            position: "fixed",
            color: "rgba(255,255,255,0.03)",
            fontSize: "80px", // Reducido de 96px
            fontWeight: "900",
            userSelect: "none",
            pointerEvents: "none",
            left: `${dollar.left}%`,
            top: `${dollar.top}%`,
            transform: `rotate(${dollar.rotation}deg)`,
            animation: `floatSlow ${dollar.duration}s ease-in-out infinite ${dollar.delay}s`,
            willChange: "transform",
          }}
        >
          $
        </div>
      ))}
    </div>
  );
}
