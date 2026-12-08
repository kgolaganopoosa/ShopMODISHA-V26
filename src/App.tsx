import React from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { Header } from './components/Header';
import { BottomMenu } from './components/BottomMenu';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { HomeView } from './components/HomeView';
import { ErrandsView } from './components/ErrandsView';
import { BusinessesView } from './components/BusinessesView';
import { EventsView } from './components/EventsView';
import { EducationView } from './components/EducationView';
import { AIStoreView } from './components/AIStoreView';
import { CarsView } from './components/CarsView';
import { TaxiCalculatorView } from './components/TaxiCalculatorView';
import { JobsCVView } from './components/JobsCVView';
import { CommunityView } from './components/CommunityView';
import { ArcknowledgeStoreView } from './components/ArcknowledgeStoreView';
import { LendView } from './components/LendView';
import { AdvertisingView } from './components/AdvertisingView';
import { NotificationsView } from './components/NotificationsView';
import { InboxView } from './components/InboxView';
import { ProfileView } from './components/ProfileView';
import { ArrowLeft } from 'lucide-react';

const PlatformShell: React.FC = () => {
  const { activeSection, setActiveSection } = usePlatform();

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomeView />;
      case 'errands':
        return <ErrandsView />;
      case 'businesses':
        return <BusinessesView />;
      case 'events':
        return <EventsView />;
      case 'education':
        return <EducationView />;
      case 'ai-store':
        return <AIStoreView />;
      case 'cars':
        return <CarsView />;
      case 'taxi':
        return <TaxiCalculatorView />;
      case 'jobs':
        return <JobsCVView />;
      case 'community':
        return <CommunityView />;
      case 'arcknowledge-store':
        return <ArcknowledgeStoreView />;
      case 'lend':
        return <LendView />;
      case 'advertising':
        return <AdvertisingView />;
      case 'notifications':
        return <NotificationsView />;
      case 'inbox':
        return <InboxView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-950">
      <Header />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 sm:px-6 sm:pt-8">
        {activeSection !== 'home' && (
          <div className="mb-5">
            <button
              type="button"
              onClick={() => setActiveSection('home')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs font-semibold text-neutral-800 hover:border-neutral-950 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </button>
          </div>
        )}
        {renderSection()}
      </main>

      <Footer />
      <BottomMenu />
      <OfflineIndicator />
      <AdminDashboardModal />
    </div>
  );
};

export default function App() {
  return (
    <PlatformProvider>
      <PlatformShell />
    </PlatformProvider>
  );
}
