import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { IntroProvider } from './components/IntroPreloader';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PublicServicePage } from './pages/PublicServicePage';
import { EnterprisePage } from './pages/EnterprisePage';
import { GovernancePage } from './pages/GovernancePage';
import { RecognitionPage } from './pages/RecognitionPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { CommunityPage } from './pages/CommunityPage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/public-service" element={<PublicServicePage />} />
              <Route path="/enterprise" element={<EnterprisePage />} />
              <Route path="/governance" element={<GovernancePage />} />
              <Route path="/recognition" element={<RecognitionPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </IntroProvider>
    </MotionConfig>
  );
}
