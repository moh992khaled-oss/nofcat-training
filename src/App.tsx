import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProgramsPage from './pages/ProgramsPage';
import TrainersPage from './pages/TrainersPage';
import CalendarPage from './pages/CalendarPage';
import ResourcesPage from './pages/ResourcesPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';

// Admin Pages
import LoginPage from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import NewsManagementPage from './pages/admin/NewsManagementPage';
import PagesManagementPage from './pages/admin/PagesManagementPage';
import ProgramsManagementPage from './pages/admin/ProgramsManagementPage';
import TraineesManagementPage from './pages/admin/TraineesManagementPage';
import MessagesPage from './pages/admin/MessagesPage';
import SettingsManagementPage from './pages/admin/SettingsManagementPage';
import UsersManagementPage from './pages/admin/UsersManagementPage';
import PartnersPage from './pages/admin/PartnersPage';
import StatsPage from './pages/admin/StatsPage';
import TrainersAdminPage from './pages/admin/TrainersPage';
import CertificatesPage from './pages/admin/CertificatesPage';
import MediaPage from './pages/admin/MediaPage';
import RegistrationsPage from './pages/admin/RegistrationsPage';
import ActivityLogPage from './pages/admin/ActivityLogPage';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Site */}
            <Route path="/" element={<Layout><HomePage /></Layout>} />
            <Route path="/about" element={<Layout><AboutPage /></Layout>} />
            <Route path="/programs" element={<Layout><ProgramsPage /></Layout>} />
            <Route path="/trainers" element={<Layout><TrainersPage /></Layout>} />
            <Route path="/calendar" element={<Layout><CalendarPage /></Layout>} />
            <Route path="/resources" element={<Layout><ResourcesPage /></Layout>} />
            <Route path="/news" element={<Layout><NewsPage /></Layout>} />
            <Route path="/gallery" element={<Layout><GalleryPage /></Layout>} />
            <Route path="/contact" element={<Layout><ContactPage /></Layout>} />

            {/* Admin Login */}
            <Route path="/admin/login" element={<LoginPage />} />

            {/* Admin Panel */}
            <Route path="/admin" element={<DashboardPage />} />
            <Route path="/admin/pages" element={<PagesManagementPage />} />
            <Route path="/admin/news" element={<NewsManagementPage />} />
            <Route path="/admin/programs" element={<ProgramsManagementPage />} />
            <Route path="/admin/trainers" element={<TrainersAdminPage />} />
            <Route path="/admin/trainees" element={<TraineesManagementPage />} />
            <Route path="/admin/registrations" element={<RegistrationsPage />} />
            <Route path="/admin/certificates" element={<CertificatesPage />} />
            <Route path="/admin/messages" element={<MessagesPage />} />
            <Route path="/admin/media" element={<MediaPage />} />
            <Route path="/admin/partners" element={<PartnersPage />} />
            <Route path="/admin/stats" element={<StatsPage />} />
            <Route path="/admin/users" element={<UsersManagementPage />} />
            <Route path="/admin/settings" element={<SettingsManagementPage />} />
            <Route path="/admin/activity" element={<ActivityLogPage />} />

            {/* Redirect old admin paths */}
            

            {/* Fallback */}
            <Route path="*" element={<Layout><HomePage /></Layout>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;