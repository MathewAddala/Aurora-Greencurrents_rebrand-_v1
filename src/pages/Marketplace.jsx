import { useState, useMemo } from 'react';
import { useMarket } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import TradeCard from '../components/marketplace/TradeCard';

const MarketSection = ({ title, description, children }) => (
    <div>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="text-text-secondary mt-1">{description}</p>
        <div className="mt-6">{children}</div>
    </div>
);

const TabButton = ({ name, active, onClick }) => (
    <button onClick={onClick} className={`px-4 py-2 text-sm font-medium transition-colors relative ${active ? 'text-primary' : 'text-text-secondary hover:text-white'}`}>
        {name}
        {active && <motion.div layoutId="activeTabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
    </button>
);

const Marketplace = () => {
    const { users, playerId, handleOpenTradeModal } = useMarket();
    const [activeTab, setActiveTab] = useState('buy');

    const { sellers, buyers } = useMemo(() => ({
        sellers: users.filter(u => u.id !== playerId && u.surplus > 0).sort((a, b) => a.price - b.price),
        buyers: users.filter(u => u.id !== playerId && u.demand > 0).sort((a, b) => b.price - a.price)
    }), [users, playerId]);

    const top3CheapestSellers = sellers.slice(0, 3);
    const top3LargestSellers = [...sellers].sort((a, b) => b.surplus - a.surplus).slice(0, 3);
    const top3HighestBuyers = buyers.slice(0, 3);

    return (
        <motion.div key="marketplace" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }} className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-white">Marketplace</h1>
                <p className="text-text-secondary mt-2">Trade renewable energy credits in a live, simulated market.</p>
                <div className="mt-6 border-b border-card-border">
                    <div className="flex space-x-4">
                        <TabButton name="Buy Credits" active={activeTab === 'buy'} onClick={() => setActiveTab('buy')} />
                        <TabButton name="Sell Credits" active={activeTab === 'sell'} onClick={() => setActiveTab('sell')} />
                    </div>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'buy' ? (
                    <motion.div key="buy-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-10">
                        <MarketSection title="Top 3 Cheapest Sellers" description="Get the best price per kWh from these sellers.">
                            <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {top3CheapestSellers.map(user => <TradeCard key={user.id} user={user} type="buy" onTrade={() => handleOpenTradeModal(user.id, 'buy')} />)}
                            </motion.div>
                        </MarketSection>
                        <MarketSection title="Top 3 Largest Surplus" description="Buy in bulk from sellers with the most available energy.">
                             <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {top3LargestSellers.map(user => <TradeCard key={user.id} user={user} type="buy" onTrade={() => handleOpenTradeModal(user.id, 'buy')} />)}
                            </motion.div>
                        </MarketSection>
                    </motion.div>
                ) : (
                    <motion.div key="sell-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-10">
                         <MarketSection title="Top 3 Highest Bidders" description="Sell your surplus credits for the highest price.">
                            <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {top3HighestBuyers.map(user => <TradeCard key={user.id} user={user} type="sell" onTrade={() => handleOpenTradeModal(user.id, 'sell')} />)}
                            </motion.div>
                        </MarketSection>
                        <MarketSection title="More Buyers" description="Explore all available buyers in the market.">
                             <motion.div variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {buyers.slice(3, 9).map(user => <TradeCard key={user.id} user={user} type="sell" onTrade={() => handleOpenTradeModal(user.id, 'sell')} />)}
                            </motion.div>
                        </MarketSection>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default Marketplace;