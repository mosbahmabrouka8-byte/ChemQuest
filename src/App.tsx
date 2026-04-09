import React from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';
import Specialties from './components/Specialties';
import About from './components/About';
import { Response } from './types';
import { calculateScore } from './utils';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState('home');
  const [responses, setResponses] = React.useState<Response[]>(() => {
    const saved = localStorage.getItem('chemquest_responses');
    return saved ? JSON.parse(saved) : [];
  });

  React.useEffect(() => {
    localStorage.setItem('chemquest_responses', JSON.stringify(responses));
  }, [responses]);

  const handleSubmit = (data: Omit<Response, 'id' | 'submitted_at'>) => {
    const newResponse: Response = {
      ...data,
      id: Date.now(),
      submitted_at: new Date().toISOString()
    };
    setResponses(prev => [...prev, newResponse]);
  };

  const avgScore = responses.length > 0 
    ? Math.round(responses.reduce((acc, r) => acc + calculateScore(r).percentage, 0) / responses.length)
    : 0;

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} totalResponses={responses.length} avgScore={avgScore} />;
      case 'questionnaire':
        return <Questionnaire onSubmit={handleSubmit} onNavigate={setCurrentPage} />;
      case 'results':
        return <Results responses={responses} />;
      case 'specialties':
        return <Specialties responses={responses} />;
      case 'about':
        return <About />;
      default:
        return <Home onNavigate={setCurrentPage} totalResponses={responses.length} avgScore={avgScore} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
