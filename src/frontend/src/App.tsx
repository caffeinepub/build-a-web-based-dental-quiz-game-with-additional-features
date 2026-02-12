import { useState } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ProfileSetupDialog from './components/auth/ProfileSetupDialog';
import QuizGame from './components/quiz/QuizGame';
import LeaderboardSection from './components/leaderboard/LeaderboardSection';
import HistorySection from './components/history/HistorySection';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Section = 'play' | 'leaderboard' | 'history';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [activeSection, setActiveSection] = useState<Section>('play');

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl">
        <Tabs value={activeSection} onValueChange={(v) => setActiveSection(v as Section)} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="play">Play Quiz</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="history">My History</TabsTrigger>
          </TabsList>

          <TabsContent value="play" className="mt-0">
            <QuizGame />
          </TabsContent>

          <TabsContent value="leaderboard" className="mt-0">
            <LeaderboardSection />
          </TabsContent>

          <TabsContent value="history" className="mt-0">
            <HistorySection />
          </TabsContent>
        </Tabs>
      </main>

      <Footer />

      {showProfileSetup && <ProfileSetupDialog />}
    </div>
  );
}
