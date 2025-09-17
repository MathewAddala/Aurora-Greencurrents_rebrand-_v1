import { AnimatePresence } from 'framer-motion';
import { useMarket } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Leaderboard from './pages/Leaderboard';
import MyStats from './pages/MyStats';
import OnboardingModal from './components/marketplace/OnboardingModal';
import TradeModal from './components/marketplace/TradeModal';
import SuccessModal from './components/marketplace/SuccessModal';

// This component is now defined OUTSIDE of App.
// This ensures it is stable and doesn't get recreated on every render.
const PageRouter = ({ page }) => {
  switch (page) {
    case 'home':
      return <Home />;
    case 'marketplace':
      return <Marketplace />;
    case 'leaderboard':
      return <Leaderboard />;
    case 'mystats':
      return <MyStats />;
    default:
      return <Home />;
  }
};

function App() {
  const { page } = useMarket();

  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary">
      {page !== 'home' && <Navbar />}
      <main className={`flex-1 container mx-auto px-4 ${page !== 'home' ? 'py-8' : ''}`}>
        <AnimatePresence mode="wait">
          {/* We now render the stable PageRouter component */}
          {/* The key={page} ensures animations ONLY run when the page state changes */}
          <PageRouter key={page} page={page} />
        </AnimatePresence>
      </main>

      {/* Global modals can remain here */}
      <OnboardingModal />
      <TradeModal />
      <SuccessModal />
    </div>
  );
}

export default App;
