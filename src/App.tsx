
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Questionnaire from './pages/Questionnaire';
import ResultDashboard from './pages/ResultDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/teste" element={<Questionnaire />} />
        <Route path="/resultado" element={<ResultDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
