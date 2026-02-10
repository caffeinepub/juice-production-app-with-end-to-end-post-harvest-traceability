import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/auth/useCallerUserProfile';
import SignedOutLandingPage from './pages/SignedOutLandingPage';
import PublicTracePage from './pages/PublicTracePage';
import ProfileSetupDialog from './components/auth/ProfileSetupDialog';
import AppLayout from './components/layout/AppLayout';
import WorkflowPage from './pages/WorkflowPage';
import TraceLookupPage from './pages/TraceLookupPage';
import ProductLotDetailPage from './pages/ProductLotDetailPage';
import { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

type Page = 'workflow' | 'lookup' | 'lot-detail';

export default function App() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [currentPage, setCurrentPage] = useState<Page>('workflow');
  const [selectedLotId, setSelectedLotId] = useState<string | null>(null);

  const isAuthenticated = !!identity;

  // Check for public lot ID in URL
  const [publicLotId, setPublicLotId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lotId = params.get('publicLotId');
    if (lotId) {
      setPublicLotId(lotId);
    }
  }, []);

  // Show public trace page when not authenticated and publicLotId is present
  if (!isAuthenticated && publicLotId) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <PublicTracePage lotId={publicLotId} />
        <Toaster />
      </ThemeProvider>
    );
  }

  // Show landing page when not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <SignedOutLandingPage />
        <Toaster />
      </ThemeProvider>
    );
  }

  // Show profile setup dialog when authenticated but no profile
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const handleNavigate = (page: Page, lotId?: string) => {
    setCurrentPage(page);
    if (lotId) {
      setSelectedLotId(lotId);
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppLayout currentPage={currentPage} onNavigate={handleNavigate}>
        {currentPage === 'workflow' && <WorkflowPage onViewLot={(lotId) => handleNavigate('lot-detail', lotId)} />}
        {currentPage === 'lookup' && <TraceLookupPage onViewLot={(lotId) => handleNavigate('lot-detail', lotId)} />}
        {currentPage === 'lot-detail' && selectedLotId && (
          <ProductLotDetailPage lotId={selectedLotId} onBack={() => handleNavigate('workflow')} />
        )}
      </AppLayout>
      {showProfileSetup && <ProfileSetupDialog />}
      <Toaster />
    </ThemeProvider>
  );
}
