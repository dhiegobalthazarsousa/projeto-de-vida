import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { profiles } from '../data/profiles';
import type { ProfileType } from '../data/questions';
import { Printer, RefreshCw, Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';

const ResultDashboard: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  if (!location.state || !location.state.profile) {
    return <Navigate to="/" />;
  }

  const profileKey = location.state.profile as ProfileType;
  const result = profiles[profileKey];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '4rem', paddingTop: '2rem' }}>
      
      {/* Action Bar (No Print) */}
      <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginBottom: '2rem' }}>
        <button onClick={handlePrint} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Printer size={18} /> Salvar PDF
        </button>
        <button onClick={() => navigate('/')} className="btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '1rem' }}>
          <RefreshCw size={18} /> Refazer Teste
        </button>
      </div>

      {/* Header Profile */}
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', marginBottom: '3rem' }}>
        <h3 className="text-muted" style={{ textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>Seu Perfil Ideal</h3>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>{result.title}</h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
          {result.description}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
          {result.traits.map((trait, i) => (
            <span key={i} style={{ 
              background: 'rgba(255, 255, 255, 0.1)', 
              padding: '0.5rem 1.5rem', 
              borderRadius: '2rem',
              border: '1px solid var(--border-color)'
            }}>
              {trait}
            </span>
          ))}
        </div>
      </div>

      {/* Details Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        
        {/* Courses */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--primary-color)', padding: '0.75rem', borderRadius: '1rem' }}>
              <GraduationCap size={24} color="white" />
            </div>
            <h2 style={{ fontSize: '1.5rem' }}>Cursos Recomendados</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {result.courses.map((course, i) => (
              <div key={i} style={{ padding: '1rem', background: 'var(--bg-glass)', borderRadius: '0.75rem', border: '1px solid var(--border-color)' }}>
                <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{course.name}</h4>
                <span className="text-muted" style={{ fontSize: '0.875rem' }}>{course.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Companies */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--secondary-color)', padding: '0.75rem', borderRadius: '1rem' }}>
              <Briefcase size={24} color="white" />
            </div>
            <h2 style={{ fontSize: '1.5rem' }}>Empresas Alvo</h2>
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {result.companies.map((company, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1.125rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--secondary-color)' }} />
                {company}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Next Steps */}
      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>Seu Plano de Ação (Próximos Passos)</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
          {result.nextSteps.map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <CheckCircle2 color="var(--accent-color)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
              <p style={{ fontSize: '1.125rem' }}>{step}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ResultDashboard;
