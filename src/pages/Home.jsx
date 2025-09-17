import { motion } from 'framer-motion';
import { useMarket } from '../context/AppContext';
import { Zap, TrendingUp, BarChart } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, children }) => (
    <div className="bg-card border border-card-border rounded-lg p-6 text-center">
        <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
                <Icon className="h-6 w-6 text-primary" />
            </div>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-text-secondary">{children}</p>
    </div>
);

const Home = () => {
    const { setPage } = useMarket();

    return (
        <motion.div 
            key="home" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            transition={{ duration: 0.8 }}
            className="space-y-20 text-center"
        >
            {/* Hero Section */}
            <section className="pt-16 pb-12">
                <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-extrabold tracking-tight text-white"
                >
                    The Future of <span className="text-primary animate-pulse">Clean Energy</span> is Here.
                </motion.h1>
                <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="mt-6 max-w-3xl mx-auto text-lg text-text-secondary"
                >
                    Project Aurora is a high-fidelity simulation of a peer-to-peer Renewable Energy Credit (REC) marketplace. Experience the power of decentralized grids.
                </motion.p>
                <motion.button
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    onClick={() => setPage('marketplace')}
                    className="mt-10 px-8 py-4 bg-primary text-background font-bold rounded-lg text-lg transition-all hover:bg-primary/80 hover:shadow-glow-md"
                >
                    Enter the Simulation
                </motion.button>
            </section>
            
            

            {/* Features Section */}
            <section>
                 <h2 className="text-3xl font-bold text-white mb-12">Simulate a Living Economy</h2>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <FeatureCard icon={Zap} title="Live Trading">
                        Buy and sell energy credits with households and institutions in a dynamic, real-time marketplace.
                    </FeatureCard>
                    <FeatureCard icon={TrendingUp} title="Market Analytics">
                        Track your performance, analyze market price trends, and monitor your environmental impact.
                    </FeatureCard>
                     <FeatureCard icon={BarChart} title="Competitive Leaderboard">
                        Compete for the top spot. Rank based on volume, revenue, and CO₂ savings.
                    </FeatureCard>
                 </div>
            </section>
        </motion.div>
    );
};

export default Home;