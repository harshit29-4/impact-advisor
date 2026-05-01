// App.jsx — Router + Global Context Provider
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import FeedbackPage from './pages/FeedbackPage';
import AnalysisPage from './pages/AnalysisPage';
import AgentPage from './pages/AgentPage';
import PriorityPage from './pages/PriorityPage';
import TeamsPage from './pages/TeamsPage';
import EmailDigestPage from './pages/EmailDigestPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="/analysis" element={<AnalysisPage />} />
            <Route path="/agent" element={<AgentPage />} />
            <Route path="/priorities" element={<PriorityPage />} />
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/digest" element={<EmailDigestPage />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
