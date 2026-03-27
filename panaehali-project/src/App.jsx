import React, { useEffect, useState } from 'react';

const App = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Запускаем анимацию появления при загрузке
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div style={styles.container}>
      {/* Стили прописаны внизу в объекте или через тег style */}
      <style>{`
        { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; padding: 0; background: #0a0a0f; }
        html { background: #0a0a0f; }
      `}</style>
      <div style={{ ...styles.content, opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)' }}>
        
        {/* ВЕРХНИЙ БЛОК (HERO SECTION) */}
        <header style={styles.header}>
          {/* МЕСТО ПОД ЛОГОТИП */}
          <div style={styles.logoPlaceholder}>
            <img src="/12345.png" alt="Логотип" style={{ width: "150px", height: "150px" }} />
        
          </div>
          
          <h1 style={styles.title}>ПАНАЕХАЛИ</h1>
          <p style={styles.slogan}>Атмосфера, в которую хочется вернуться</p>
        </header>

        {/* ОСНОВНОЙ БЛОК С КНОПКАМИ */}
        <main style={styles.buttonContainer}>
          
          {/* ИНСТАГРАМ — Менять ссылку в href */}
          <a href="https://www.instagram.com/panaehali_kokshetau?igsh=bTRzN25mcnB2aXg5" target="_blank" rel="noreferrer" className="neon-button" style={styles.button}>
            <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            INSTAGRAM
          </a>

          {/* WHATSAPP — Менять номер в href */}
          <a href="https://wa.me/77763001313" target="_blank" rel="noreferrer" className="neon-button" style={styles.button}>
            <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-10.6 8.38 8.38 0 0 1 3.9.9L22 2l-1.5 5.5Z"></path></svg>
            WHATSAPP
          </a>

          {/* 2GIS — Менять ссылку в href */}
          <a href="https://go.2gis.com/gUfxx" target="_blank" rel="noreferrer" className="neon-button" style={styles.button}>
            <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            2GIS (КАРТА)
          </a>

          {/* ПОЗВОНИТЬ — Менять номер в tel: */}
          <a href="tel:+777763001313" className="neon-button" style={{ ...styles.button, borderColor: '#00f2ff', color: '#00f2ff' }}>
            <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            ПОЗВОНИТЬ
          </a>

        </main>

        {/* ФУТЕР */}
        <footer style={styles.footer}>
          <p>© Панаехали — здесь свои</p>
        </footer>
      </div>
    </div>
  );
};

// CSS СТИЛИ
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0a0a',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    color: '#fff',
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    overflow: 'hidden',
  },
  
  content: {
    width: '100%',
    maxWidth: '450px',
    textAlign: 'center',
    transition: 'all 1s ease-out',
  },
  header: {
    marginBottom: '40px',
  },
  logoPlaceholder: {
    width: '100px',
    height: '100px',
    border: '2px dashed #444',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '0 auto 20px',
    fontSize: '10px',
    color: '#666',
  },
  title: {
    fontSize: '3rem',
    margin: '0',
    letterSpacing: '5px',
    color: '#fff',
    textShadow: '0 0 10px #ff00ff, 0 0 20px #ff00ff',
  },
  slogan: {
    fontSize: '1rem',
    color: '#aaa',
    marginTop: '10px',
    fontStyle: 'italic',
  },
  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px',
    fontSize: '1.1rem',
    fontWeight: '600',
    textDecoration: 'none',
    color: '#ff00ff',
    border: '2px solid #ff00ff',
    borderRadius: '12px',
    backgroundColor: 'rgba(255, 0, 255, 0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    backdropFilter: 'blur(5px)',
  },
  icon: {
    width: '24px',
    height: '24px',
    marginRight: '15px',
  },
  footer: {
    marginTop: '50px',
    fontSize: '0.8rem',
    color: '#444',
  }
};

// CSS АНИМАЦИИ ХОВЕРА
const hoverAnimations = `
  .neon-button:hover {
    transform: scale(1.03);
    box-shadow: 0 0 15px rgba(255, 0, 255, 0.5);
    background-color: rgba(255, 0, 255, 0.15) !important;
  }
  .neon-button:active {
    transform: scale(0.98);
  }
  @media (max-width: 480px) {
    h1 { font-size: 2.2rem !important; }
    .neon-button { padding: 15px !important; font-size: 1rem !important; }
  }
`;

export default App;