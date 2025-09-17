import { motion } from 'framer-motion';
import { Home, Building, TrendingUp, TrendingDown } from 'lucide-react';

const TradeCard = ({ user, type, onTrade }) => {
    const isBuy = type === 'buy';
    const energyValue = isBuy ? user.surplus : user.demand;
    const energyLabel = isBuy ? 'Surplus' : 'Demand';

    return (
        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-card border border-card-border rounded-lg p-5 flex flex-col space-y-4 transition-all duration-300 hover:border-primary/80 hover:shadow-glow-md">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-bold text-white">{user.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-text-secondary mt-1">
                        {user.type === 'Household' ? <Home size={16} /> : <Building size={16} />}
                        <span>{user.type}</span>
                    </div>
                </div>
                <div className={`text-xl font-bold ${isBuy ? 'text-green-400' : 'text-red-400'}`}>₹{user.price.toFixed(2)}</div>
            </div>
            <div className="space-y-2">
                <div className="flex justify-between text-sm text-text-secondary"><span>{energyLabel}</span><span>{energyValue.toFixed(1)} kWh</span></div>
                <div className="w-full bg-background rounded-full h-2.5">
                    <div className="bg-primary h-2.5 rounded-full" style={{ width: `${(energyValue / (user.generated > 0 ? user.generated : 100)) * 100}%` }}></div>
                </div>
            </div>
            <button onClick={onTrade} className={`w-full flex justify-center items-center space-x-2 py-2.5 rounded-lg font-semibold transition-all duration-300 ${isBuy ? 'bg-primary/90 text-background hover:bg-primary hover:shadow-glow-md' : 'bg-red-500/90 text-white hover:bg-red-500 hover:shadow-lg'}`}>
                {isBuy ? <TrendingDown size={18} /> : <TrendingUp size={18} />}
                <span>{isBuy ? 'Buy Credits' : 'Sell Credits'}</span>
            </button>
        </motion.div>
    );
};

export default TradeCard;
