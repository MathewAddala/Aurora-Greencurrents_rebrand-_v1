import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMarket } from '../../context/AppContext';
import { X } from 'lucide-react';

const TradeModal = () => {
    const { isTradeModalOpen, handleCloseTradeModal, handleExecuteTrade, activeTrade, player } = useMarket();
    const [amount, setAmount] = useState(1);

    const isBuy = activeTrade?.tradeType === 'buy';

    const maxAmount = useMemo(() => {
        if (!activeTrade || !player) return 0;
        if (isBuy) {
            return Math.min(activeTrade.targetUser.surplus, player.wallet / activeTrade.targetUser.price);
        } else {
            return Math.min(activeTrade.targetUser.demand, player.credits);
        }
    }, [activeTrade, player, isBuy]);

    useEffect(() => {
        if (isTradeModalOpen) {
            setAmount(Math.max(0.1, Math.min(1, maxAmount)));
        }
    }, [isTradeModalOpen, maxAmount]);

    if (!activeTrade) return null;

    const { targetUser } = activeTrade;
    const totalCost = (amount * targetUser.price).toFixed(2);
    const totalRevenue = (amount * player.price).toFixed(2);

    return (
        <AnimatePresence>
            {isTradeModalOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={handleCloseTradeModal}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-card border border-card-border rounded-lg w-full max-w-md p-8 m-4 text-white" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">{isBuy ? 'Buy Credits From' : 'Sell Credits To'} <span className="text-primary">{targetUser.name}</span></h2>
                            <button onClick={handleCloseTradeModal} className="text-text-secondary hover:text-white"><X /></button>
                        </div>
                        <div className="space-y-6">
                            <div className="p-4 bg-background rounded-md space-y-2">
                                <div className="flex justify-between text-sm"><span className="text-text-secondary">Price per kWh</span><span>₹{isBuy ? targetUser.price.toFixed(2) : player.price.toFixed(2)}</span></div>
                                <div className="flex justify-between text-sm"><span className="text-text-secondary">{isBuy ? 'Available Surplus' : 'Available Demand'}</span><span>{isBuy ? targetUser.surplus.toFixed(1) : targetUser.demand.toFixed(1)} kWh</span></div>
                                 <div className="flex justify-between text-sm"><span className="text-text-secondary">{isBuy ? 'Your Wallet' : 'Your Credits'}</span><span>{isBuy ? `₹${player.wallet.toFixed(2)}` : `${player.credits.toFixed(1)} kWh`}</span></div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-2">Amount to {isBuy ? 'Buy' : 'Sell'} (kWh)</label>
                                <input type="range" min="0.1" max={maxAmount.toFixed(1)} step="0.1" value={amount} onChange={(e) => setAmount(parseFloat(e.target.value))} className="w-full h-2 bg-background rounded-lg appearance-none cursor-pointer" />
                                <div className="flex justify-between text-xs mt-1"><span>0.1</span><span>{maxAmount.toFixed(1)}</span></div>
                            </div>
                            <div className="text-center"><div className="text-4xl font-bold text-primary">{amount.toFixed(1)} <span className="text-2xl text-text-secondary">kWh</span></div></div>
                            <div className="p-4 bg-primary/10 rounded-md text-center">
                                <p className="text-text-secondary text-sm">{isBuy ? 'Total Cost' : 'Estimated Revenue'}</p>
                                <p className="text-2xl font-bold">₹{isBuy ? totalCost : totalRevenue}</p>
                            </div>
                            <button onClick={() => handleExecuteTrade(amount)} disabled={amount <= 0 || amount > maxAmount} className="w-full py-3 bg-primary text-background font-bold rounded-lg transition-all hover:bg-primary/80 disabled:bg-gray-600 disabled:cursor-not-allowed">Confirm Trade & Save CO₂</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default TradeModal;
