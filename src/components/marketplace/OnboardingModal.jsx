import { motion } from 'framer-motion';
import { useMarket } from '../../context/AppContext';

const OnboardingModal = () => {
    const { isOnboardingModalOpen, setOnboardingModalOpen } = useMarket();

    if (!isOnboardingModalOpen) return null;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="bg-card border border-card-border rounded-lg w-full max-w-lg p-8 m-4 text-white text-center space-y-6">
                <h1 className="text-3xl font-bold text-primary">Welcome to Project Aurora</h1>
                <p className="text-text-secondary">You are about to enter a live simulation of a decentralized clean energy marketplace. Trade renewable energy credits, track your impact, and compete to build a greener grid.</p>
                <p className="text-sm p-4 bg-primary/10 rounded-md text-primary/80">This is a prototype for demonstration. All data is simulated and will reset on page refresh.</p>
                <button onClick={() => setOnboardingModalOpen(false)} className="w-1/2 py-3 bg-primary text-background font-bold rounded-lg transition-all hover:bg-primary/80 hover:shadow-glow-md">Let's Begin</button>
            </motion.div>
        </motion.div>
    );
};

export default OnboardingModal;
