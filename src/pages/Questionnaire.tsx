import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';
import type { ProfileType } from '../data/questions';
import { ArrowLeft, BrainCircuit } from 'lucide-react';

const Questionnaire: React.FC = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Record<ProfileType, number>>({
    tech: 0,
    human: 0,
    business: 0,
    creative: 0
  });
  
  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleOptionClick = (profile: ProfileType) => {
    const newScores = { ...scores, [profile]: scores[profile] + 1 };
    
    if (currentIndex < questions.length - 1) {
      setScores(newScores);
      setCurrentIndex(currentIndex + 1);
    } else {
      // Find the profile with the highest score
      const resultProfile = Object.keys(newScores).reduce((a, b) => 
        newScores[a as ProfileType] > newScores[b as ProfileType] ? a : b
      ) as ProfileType;
      
      navigate('/resultado', { state: { profile: resultProfile, scores: newScores } });
    }
  };



  return (
    <div className="container animate-fade-in" style={{ maxWidth: '800px', paddingTop: '4rem' }}>
      
      {/* Header & Progress */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <button onClick={() => navigate('/')} className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>
          <ArrowLeft size={20} /> Voltar
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BrainCircuit color="var(--primary-color)" />
          <span style={{ fontWeight: '600' }}>Questão {currentIndex + 1} de {questions.length}</span>
        </div>
      </div>

      <div style={{ width: '100%', height: '6px', background: 'var(--bg-card)', borderRadius: '3px', marginBottom: '4rem', overflow: 'hidden' }}>
        <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary-color)', transition: 'width 0.3s ease' }} />
      </div>

      {/* Question Area */}
      <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem' }}>{question.text}</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
          {question.options.map((opt) => (
            <div 
              key={opt.id} 
              className="option-card"
              onClick={() => handleOptionClick(opt.profile)}
            >
              <div style={{ 
                width: '24px', height: '24px', borderRadius: '50%', 
                border: '2px solid var(--text-muted)', display: 'flex', 
                alignItems: 'center', justifyContent: 'center' 
              }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'transparent' }} className="inner-circle" />
              </div>
              <span style={{ fontSize: '1.125rem' }}>{opt.text}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Questionnaire;
