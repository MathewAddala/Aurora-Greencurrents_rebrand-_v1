import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMarket } from '../context/AppContext';
import { Award, TrendingUp, BadgeIndianRupee, Leaf } from 'lucide-react';

// This is a re-usable card for the top 3 finishers
const PodiumCard = ({ user, rank, metric, unit }) => {
    const styles = {
        1: { bg: 'bg-yellow-400/10', borderColor: 'border-yellow-400', textColor: 'text-yellow-400' },
        2: { bg: 'bg-gray-400/10', borderColor: 'border-gray-400', textColor: 'text-gray-400' },
        3: { bg: 'bg-orange-400/10', borderColor: 'border-orange-400', textColor: 'text-orange-400' },
    }[rank];

    return (
        <motion.div 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: rank * 0.1 }} 
            className={`relative p-6 rounded-lg border ${styles.borderColor} ${styles.bg} flex flex-col items-center text-center space-y-3`}
        >
            <div className={`absolute top-3 right-3 text-4xl font-bold ${styles.textColor} opacity-20`}>#{rank}</div>
            <div className={`p-3 rounded-full bg-card border border-card-border`}>
                <Award className={`h-8 w-8 ${styles.textColor}`} />
            </div>
            <h3 className="text-xl font-semibold text-white">{user.name}</h3>
            <p className="text-sm text-text-secondary">{user.type}</p>
            <p className={`text-3xl font-bold ${styles.textColor}`}>
                {user.stats[metric].toFixed(1)} <span className="text-lg">{unit}</span>
            </p>
        </motion.div>
    );
};

// NEW: A button component for our tabs
const TabButton = ({ title, icon: Icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300
            ${isActive ? 'bg-primary/10 text-primary shadow-glow-sm' : 'text-text-secondary hover:bg-card hover:text-white'}`}
    >
        <Icon className="h-5 w-5" />
        <span>{title}</span>
    </button>
);

const Leaderboard = () => {
    const { users } = useMarket();
    // NEW: State to track the active category
    const [activeCategory, setActiveCategory] = useState('energySold');

    // NEW: An object to hold all our leaderboard configurations
    const categories = {
        energySold: { title: "Top Sellers", unit: "kWh", icon: TrendingUp },
        moneyEarned: { title: "Top Earners", unit: "₹", icon: BadgeIndianRupee },
        co2Saved: { title: "Top CO₂ Savers", unit: "kg", icon: Leaf },
    };

    // NEW: Get the current category's data and sort it
    const rankedUsers = [...users].sort((a, b) => b.stats[activeCategory] - a.stats[activeCategory]).slice(0, 3);
    const currentCategory = categories[activeCategory];

    return (
        <motion.div 
            key="leaderboard" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }} 
            transition={{ duration: 0.5 }} 
            className="space-y-10"
        >
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-white">Hall of Fame</h1>
                <p className="text-text-secondary mt-2">Recognizing the top performers in the green energy market.</p>
            </div>

            {/* NEW: Interactive Tab Navigation */}
            <div className="flex justify-center bg-card p-2 rounded-lg border border-card-border">
                {Object.entries(categories).map(([key, { title, icon }]) => (
                    <TabButton
                        key={key}
                        title={title}
                        icon={icon}
                        isActive={activeCategory === key}
                        onClick={() => setActiveCategory(key)}
                    />
                ))}
            </div>
            
            {/* UPDATED: Dynamic leaderboard section */}
            <section>
                <motion.h2 
                    key={currentCategory.title} // This makes the title re-animate on change
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center space-x-3 text-2xl font-semibold text-white mb-8"
                >
                    <currentCategory.icon className="text-primary" />
                    <span>{currentCategory.title}</span>
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {rankedUsers.map((user, i) => (
                        <PodiumCard 
                            key={user.id + activeCategory} // Add category to key for re-animation
                            user={user} 
                            rank={i + 1} 
                            metric={activeCategory} 
                            unit={currentCategory.unit} 
                        />
                    ))}
                </div>
            </section>
        </motion.div>
    );
};

export default Leaderboard;