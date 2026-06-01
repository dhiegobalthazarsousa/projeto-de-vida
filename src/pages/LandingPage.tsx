import { useNavigate } from 'react-router-dom';
import { Compass, Sparkles, Target, ArrowRight } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="container animate-fade-in" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <Compass size={64} color="var(--primary-color)" style={{ filter: 'drop-shadow(0 0 10px var(--primary-glow))' }} />
      </div>

      <h1 style={{ fontSize: '4rem', marginBottom: '1rem', lineHeight: '1.1' }}>
        Descubra o seu <br/>
        <span className="text-gradient">Projeto de Vida</span>
      </h1>
      
      <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '3rem' }}>
        Um mapa completo para o seu futuro. Responda a algumas perguntas com o nosso especialista virtual e descubra os cursos, empresas e habilidades ideais para o seu perfil.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '4rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem', width: '250px' }}>
          <Sparkles size={32} color="var(--secondary-color)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Análise Profunda</h3>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>Mapeamos suas reais habilidades e interesses.</p>
        </div>
        
        <div className="glass-panel" style={{ padding: '1.5rem', width: '250px' }}>
          <Target size={32} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Plano de Ação</h3>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>Descubra quais cursos fazer e onde trabalhar.</p>
        </div>
      </div>

      <button className="btn-primary" onClick={() => navigate('/teste')} style={{ padding: '1rem 3rem', fontSize: '1.25rem' }}>
        Começar Jornada <ArrowRight size={24} />
      </button>

    </div>
  );
};

export default LandingPage;
