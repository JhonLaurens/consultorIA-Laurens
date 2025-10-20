
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const LabsPage = lazy(() => import('./pages/LabsPage'));
const AiConsultancyPage = lazy(() => import('./pages/AiConsultancyPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center h-screen w-full">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-accent"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-brand-dark text-brand-light min-h-screen font-sans">
        <Header />
        <main>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/labs" element={<LabsPage />} />
              <Route path="/consultancy" element={<AiConsultancyPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
